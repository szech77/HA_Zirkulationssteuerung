from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo
import pytest
from custom_components.warmwasser_zirkulation.app.schemas.control import default_schedule
from custom_components.warmwasser_zirkulation.app.services.pump_runs import (
    MAX_RUNS, merge_runs, recorder_window, run_overlay, runs_from_states, track_state)
from custom_components.warmwasser_zirkulation.app.services.usage import UsageHistory

BERLIN = ZoneInfo('Europe/Berlin')
UTC = timezone.utc
NOW = datetime(2026, 12, 6, 15, 0, tzinfo=BERLIN)  # Sunday


def at(day, hour, minute=0, second=0):
    return datetime(2026, 12, day, hour, minute, second, tzinfo=BERLIN)


def test_states_become_runs_and_unavailable_ends_a_run():
    runs = runs_from_states([(at(5, 7, 10), 'off'), (at(5, 7, 15), 'on'), (at(5, 7, 15, 30), 'on'),
                             (at(5, 7, 23), 'unavailable'), (at(5, 9), 'on')], NOW)
    assert runs == [[at(5, 7, 15), at(5, 7, 23)], [at(5, 9), None]]
    assert runs_from_states([], NOW) == []
    assert runs_from_states([(at(5, 7), 'off')], NOW) == []


def test_states_are_ordered_capped_and_need_a_timezone():
    unordered = [(at(5, 8), 'off'), (at(5, 7), 'on')]
    assert runs_from_states(unordered, NOW) == [[at(5, 7), at(5, 8)]]
    many = [(NOW - timedelta(minutes=2 * n + k), state) for n in range(MAX_RUNS + 5) for k, state in ((0, 'off'), (1, 'on'))]
    assert len(runs_from_states(many, NOW)) == MAX_RUNS
    with pytest.raises(ValueError):
        runs_from_states([(datetime(2026, 12, 5, 7), 'on')], NOW)


def test_live_tracking_is_idempotent_and_closes_runs():
    runs = []
    assert track_state(runs, 'on', at(6, 8))
    assert not track_state(runs, 'on', at(6, 8))   # repeated refresh of the same state
    assert track_state(runs, 'off', at(6, 8, 8))
    assert not track_state(runs, 'off', at(6, 8, 8))
    assert not track_state(runs, 'on', at(6, 8))   # same start already recorded
    assert runs == [[at(6, 8), at(6, 8, 8)]]
    with pytest.raises(ValueError):
        track_state(runs, 'on', datetime(2026, 12, 6, 9))


def test_recorder_runs_win_over_live_runs_after_a_restart():
    imported = [[at(5, 7), at(5, 7, 8)], [at(6, 14), None]]
    live = [[at(6, 14), None]]
    assert merge_runs(imported, live) == imported
    later = [[at(6, 14, 30), None]]
    assert merge_runs(imported, later) == [[at(5, 7), at(5, 7, 8)], [at(6, 14), at(6, 14, 30)], [at(6, 14, 30), None]]
    assert merge_runs([], live) == live


def test_overlay_covers_today_and_six_previous_days_only():
    runs = [[datetime(2026, 11, 29, 23, 59, tzinfo=BERLIN), at(1, 0, 7)],  # Sunday a week ago: excluded
            [datetime(2026, 11, 30, 0, 0, tzinfo=BERLIN), datetime(2026, 11, 30, 0, 8, tzinfo=BERLIN)],  # oldest day
            [at(2, 6, 45, 30), at(2, 6, 53)],   # Wednesday
            [at(6, 8, 15), at(6, 8, 23)],       # today
            [at(6, 14, 50), None],              # running now
            [at(6, 16), at(6, 16, 8)]]          # future: excluded
    overlay = run_overlay(runs, NOW)
    assert [(run['row'], run['slot'], run['date']) for run in overlay] == [
        ('mon', 0, '2026-11-30'), ('wed', 13, '2026-12-02'), ('sun_holiday', 16, '2026-12-06'),
        ('sun_holiday', 29, '2026-12-06')]
    _, wednesday, today, running = overlay
    assert wednesday['offset'] == pytest.approx(51.67) and not wednesday['today']
    assert (today['start'], today['end'], today['today'], today['running']) == ('08:15', '08:23', True, False)
    assert running['end'] is None and running['running']


def test_overlay_uses_local_days_and_holiday_rows():
    # 23:30 UTC on Thursday is already Friday in Berlin.
    run = [[datetime(2026, 12, 3, 23, 30, tzinfo=UTC), datetime(2026, 12, 3, 23, 38, tzinfo=UTC)]]
    assert run_overlay(run, NOW)[0]['row'] == 'fri'
    holiday = [[at(4, 7), at(4, 7, 8)]]
    assert run_overlay(holiday, NOW, {date(2026, 12, 4)}, True)[0]['row'] == 'sun_holiday'
    assert run_overlay(holiday, NOW, {date(2026, 12, 4)}, False)[0]['row'] == 'fri'


def test_recorder_window_starts_at_local_midnight_six_days_ago():
    start, end = recorder_window(NOW)
    assert start == datetime(2026, 11, 30, tzinfo=BERLIN) and end == NOW


def test_snapshot_shows_actual_runs_next_to_the_plan_without_changing_history():
    history = UsageHistory()
    settings = {'mode': 'monitoring', 'schedule': default_schedule(), 'vacation_active': False, 'vacation_windows': []}
    data = history.planning_snapshot(NOW, settings, 120, pump_runs=[[at(6, 8, 15), at(6, 8, 23)]])
    cells = {row['key']: row['cells'] for row in data['rows']}
    assert cells['sun_holiday'][16]['actual_runs'][0]['start'] == '08:15'
    assert all(not cell['actual_runs'] for key, row in cells.items() for i, cell in enumerate(row)
               if (key, i) != ('sun_holiday', 16))
    assert history.days == {}
    assert all(cell['actual_runs'] == [] for row in history.planning_snapshot(NOW, settings, 120)['rows'] for cell in row['cells'])
