from datetime import datetime, timedelta, timezone
from types import SimpleNamespace
from custom_components.warmwasser_zirkulation.app.api.status import entry_status, dashboard_status
from custom_components.warmwasser_zirkulation.app.services.coordinator import CirculationCoordinator
from custom_components.warmwasser_zirkulation.app.core.const import DOMAIN


def test_status_uses_real_values_and_does_not_invent_an_unconfigured_buffer():
    now = datetime(2026, 1, 5, 7, tzinfo=timezone.utc)
    states = {'sensor.test_supply': SimpleNamespace(state='45.2', name='Test supply',
        attributes={'unit_of_measurement': '°C'}, last_reported=now),
        'switch.test_pump': SimpleNamespace(state='off')}
    entry = SimpleNamespace(entry_id='test-entry', title='Test circulation',
        data={'flow_sensor': 'sensor.test_supply', 'pump_entity': 'switch.test_pump'}, options={})
    coordinator = CirculationCoordinator(None, None, 'switch.test_pump')
    hass = SimpleNamespace(states=SimpleNamespace(get=states.get), data={DOMAIN:{entry.entry_id:coordinator}},
        config_entries=SimpleNamespace(async_get_entry=lambda entry_id:entry))
    data = entry_status(hass, entry, coordinator, now=now)
    assert data['flow']['value'] == 45.2
    assert data['buffer'] is None
    assert data['heatmap'] is None
    assert data['next_start'] is None
    assert data['reason'] == 'monitoring'
    assert data['status_level'] == 'normal'
    states['sensor.test_supply'].last_reported = now - timedelta(minutes=11)
    assert entry_status(hass, entry, coordinator, now=now)['reason'] == 'fresh_flow_value_missing'
    states['sensor.test_supply'].state = 'nan'
    assert entry_status(hass, entry, coordinator, now=now)['flow']['value'] is None
    states['switch.test_pump'].state = 'unavailable'
    assert entry_status(hass, entry, coordinator, now=now)['reason'] == 'pump_state_unknown'
    hass.config_entries.async_get_entry = lambda entry_id:None
    assert dashboard_status(hass) == {'entries': []}


def _limit_status(now, starts_date, daily_starts, time_zone='Europe/Berlin'):
    states = {'sensor.test_supply': SimpleNamespace(state='45.2', name='Test supply',
        attributes={'unit_of_measurement': '°C'}, last_reported=now),
        'switch.test_pump': SimpleNamespace(state='off')}
    entry = SimpleNamespace(entry_id='test-entry', title='Test circulation',
        data={'flow_sensor': 'sensor.test_supply', 'pump_entity': 'switch.test_pump'}, options={})
    coordinator = CirculationCoordinator(None, None, 'switch.test_pump', max_starts=8)
    coordinator.runtime.enabled = coordinator.runtime.demand_automation = True
    coordinator.runtime.starts_date, coordinator.runtime.daily_starts = starts_date, daily_starts
    coordinator.runtime.last_reason = 'daily_limit_reached'
    hass = SimpleNamespace(states=SimpleNamespace(get=states.get), config=SimpleNamespace(time_zone=time_zone))
    return entry_status(hass, entry, coordinator, now=now)


def test_status_reports_todays_exhausted_start_limit():
    data = _limit_status(datetime(2026, 12, 6, 12, tzinfo=timezone.utc), '2026-12-06', 8)
    assert (data['daily_starts'], data['remaining_starts']) == (8, 0)
    assert data['reason'] == 'daily_limit_reached' and data['status_level'] == 'warning'


def test_status_does_not_carry_a_previous_days_start_count():
    data = _limit_status(datetime(2026, 12, 7, 5, tzinfo=timezone.utc), '2026-12-06', 8)
    assert (data['daily_starts'], data['remaining_starts']) == (0, 8)
    assert data['reason'] == 'waiting_for_demand' and data['status_level'] == 'normal'


def test_status_uses_the_local_day_boundary():
    # 23:30 UTC on 6 Dec is already 7 Dec in Berlin; in UTC it is still 6 Dec.
    now = datetime(2026, 12, 6, 23, 30, tzinfo=timezone.utc)
    assert _limit_status(now, '2026-12-06', 8)['remaining_starts'] == 8
    assert _limit_status(now, '2026-12-06', 8, time_zone=None)['remaining_starts'] == 0
    assert _limit_status(now, '2026-12-06', 8, time_zone='Invalid/Zone')['remaining_starts'] == 0
