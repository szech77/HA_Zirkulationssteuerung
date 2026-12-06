"""Versioned observation persistence using Home Assistant Store."""
from __future__ import annotations

import json
from pathlib import Path

from homeassistant.helpers.storage import Store
from .migrations import migrate_observation_payload


class ObservationStateStore(Store):
    async def async_save_confirmed(self, data):
        """Confirm destructive changes on disk; HA Store can swallow write errors."""
        await self.async_save(data)

        def read_saved_data():
            return json.loads(Path(self.path).read_text(encoding='utf-8'))

        saved = await self.hass.async_add_executor_job(read_saved_data)
        if not isinstance(saved, dict) or saved.get('data') != data:
            raise RuntimeError('Observation persistence not confirmed')

    async def _async_migrate_func(self, old_major_version, old_minor_version, old_data):
        if (old_major_version,old_minor_version) not in ((1,1),(2,1)):
            raise ValueError('Unsupported observation storage version')
        return migrate_observation_payload(old_data,self.hass.config.time_zone)
