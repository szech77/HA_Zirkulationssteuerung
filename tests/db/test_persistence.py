from copy import deepcopy
import pytest
from custom_components.warmwasser_zirkulation.app.db.migrations import (
    migrate_observation_payload,
    migrate_runtime_payload,
)


def test_version_one_observations_upgrade_without_losing_counts_learning_or_source():
    original={'days':{'2026-11-22':{'coverage':[900]*48,'events':[True]*48}},
              'threshold':.2,'learning_samples':[.3]*12,'history_entities':['sensor.test_supply','switch.test_pump']}
    before=deepcopy(original)
    migrated=migrate_observation_payload(original,'Europe/Berlin')
    assert original==before
    assert migrated['schema_version']==3
    assert migrated['days']['2026-11-22']['coverage']==[900]*48
    assert migrated['days']['2026-11-22']['events']==[True]*48
    assert migrated['days']['2026-11-22']['minutes']==[None]*48
    assert migrated['learning_samples']==[.3]*12 and migrated['threshold']==.2
    assert migrated['history_entities'][-1]=='Europe/Berlin'
    assert migrate_observation_payload(migrated,'Europe/Berlin')==migrated


@pytest.mark.parametrize('value', [None, 0, 1, 'true', [], {}])
def test_invalid_history_reset_import_policy_is_rejected(value):
    with pytest.raises(ValueError):
        migrate_observation_payload({'history_import_suppressed':value}, 'UTC')


@pytest.mark.parametrize('value', [False, True])
def test_explicit_history_import_policy_survives_migration(value):
    data = {'schema_version':3, 'history_import_suppressed':value}
    assert migrate_observation_payload(data, 'UTC') == data


@pytest.mark.parametrize('version',[0,4,True,'3'])
def test_unknown_payload_versions_are_rejected_instead_of_overwritten(version):
    original={'schema_version':version}
    for migrate in (migrate_runtime_payload,lambda value:migrate_observation_payload(value,'UTC')):
        with pytest.raises(ValueError): migrate(original)
    assert original=={'schema_version':version}


def test_automatic_runtime_migration_is_versioned_and_idempotent():
    schedule={day:[] for day in ('mon','tue','wed','thu','fri','sat','sun','holiday')}
    schedule['sun']=[{'start':'06:00','end':'10:00'}]
    schedule['holiday']=[{'start':'08:00','end':'12:00'}]
    original={'enabled':True,'demand_automation':True,'schedule':schedule,'settings_revision':4,'daily_starts':2}
    migrated=migrate_runtime_payload(original)
    assert migrated['schema_version']==3
    assert migrated['schedule']['sun_holiday']==[{'start':'08:00','end':'10:00'}]
    assert migrated['settings_revision']==5 and migrated['daily_starts']==2
    assert migrated['enabled'] is True and migrated['demand_automation'] is True
    assert migrate_runtime_payload(migrated)==migrated
    assert 'schema_version' not in original


@pytest.mark.parametrize('version',[1,2])
def test_existing_payloads_migrate_to_three_without_inventing_runtime_overrides(version):
    original={'schema_version':version,'enabled':False,'settings_revision':7,'daily_starts':2}
    result=migrate_runtime_payload(original)
    assert result['schema_version']==3 and result['settings_revision']==7
    assert result['daily_starts']==2 and 'runtime_seconds' not in result
    assert original['schema_version']==version
    observations=migrate_observation_payload({'schema_version':version,'days':{}},'UTC')
    assert observations['schema_version']==3 and observations['days']=={}
