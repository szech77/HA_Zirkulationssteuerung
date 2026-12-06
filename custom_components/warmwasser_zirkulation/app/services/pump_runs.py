"""Observed circulation runs for the heatmap overlay (no HA imports)."""
from __future__ import annotations

from datetime import datetime, timedelta

from .planning import day_group

RUN_DAYS = 7
MAX_RUNS = 500


def runs_from_states(states, until):
    """Turn ordered (time, state) pairs into closed or open pump runs.

    Only ``on`` starts a run; every other state (``off``, ``unavailable``,
    ``unknown``) ends it, so an unreachable pump is never shown as running.
    """
    runs = []
    for at, state in sorted(states, key=lambda item: item[0].timestamp()):
        if at.utcoffset() is None:
            raise ValueError('Pump state time needs a timezone')
        if state == 'on':
            if not runs or runs[-1][1] is not None:
                runs.append([at, None])
        elif runs and runs[-1][1] is None:
            runs[-1][1] = max(at, runs[-1][0])
    if runs and runs[-1][1] is not None and runs[-1][1] > until:
        runs[-1][1] = until
    return runs[-MAX_RUNS:]


def track_state(runs, state, at):
    """Apply one live pump state; returns True when the run list changed."""
    if at.utcoffset() is None:
        raise ValueError('Pump state time needs a timezone')
    if state == 'on':
        if runs and runs[-1][1] is None:
            return False
        if runs and runs[-1][0] == at:
            return False
        runs.append([at, None])
    elif runs and runs[-1][1] is None:
        runs[-1][1] = max(at, runs[-1][0])
    else:
        return False
    del runs[:-MAX_RUNS]
    return True


def merge_runs(imported, live):
    """Recorder runs are authoritative; keep only live runs that start later."""
    if not imported:
        return [list(run) for run in live][-MAX_RUNS:]
    last = imported[-1][0].timestamp()
    newer = [list(run) for run in live if run[0].timestamp() > last]
    if newer and imported[-1][1] is None:
        imported = [*imported[:-1], [imported[-1][0], newer[0][0]]]
    return [list(run) for run in imported + newer][-MAX_RUNS:]


def run_overlay(runs, now, holidays=(), calendar_enabled=False):
    """Place runs of today and the previous six local days into weekday rows."""
    zone = now.tzinfo
    first = now.date() - timedelta(days=RUN_DAYS - 1)
    result = []
    for start, end in runs:
        local = start.astimezone(zone)
        if not first <= local.date() <= now.date() or start > now:
            continue
        slot = local.hour * 2 + local.minute // 30
        seconds = (local.minute % 30) * 60 + local.second
        finish = end.astimezone(zone) if end is not None else None
        result.append({'row': day_group(local.date(), holidays if calendar_enabled else ()), 'slot': slot,
                       'date': local.date().isoformat(), 'start': local.strftime('%H:%M'),
                       'end': finish.strftime('%H:%M') if finish is not None else None,
                       'today': local.date() == now.date(), 'running': end is None,
                       'offset': round(seconds / 1800 * 100, 2)})
    return result


def recorder_window(now: datetime):
    """Local midnight six days ago up to now."""
    first = (now - timedelta(days=RUN_DAYS - 1)).replace(hour=0, minute=0, second=0, microsecond=0)
    return first, now
