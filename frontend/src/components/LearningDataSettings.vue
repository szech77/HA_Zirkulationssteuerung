<script setup lang="ts">
import { nextTick, ref } from 'vue'
import type { EntryStatus, ResetLearning } from '../types'

const props = defineProps<{ entry: EntryStatus; resetLearning?: ResetLearning; disabled?: boolean }>()
const confirming = ref(false), pending = ref(false), error = ref(''), message = ref('')
const resetButton = ref<HTMLButtonElement>(), cancelButton = ref<HTMLButtonElement>()

async function ask() {
  confirming.value = true
  message.value = ''; error.value = ''
  await nextTick()
  cancelButton.value?.focus()
}

async function cancel() {
  confirming.value = false; error.value = ''
  await nextTick()
  resetButton.value?.focus()
}

async function reset() {
  if (!confirming.value || pending.value || props.disabled || !props.resetLearning) return
  pending.value = true
  error.value = ''
  message.value = ''
  try {
    await props.resetLearning(props.entry.entry_id)
    confirming.value = false
    message.value = 'Lerndaten zurückgesetzt. Das Live-Lernen beginnt neu.'
    await nextTick()
    resetButton.value?.focus()
  } catch {
    error.value = 'Zurücksetzen konnte nicht bestätigt werden. Verbindung und Administratorrechte prüfen, Betriebsdaten aktualisieren und erneut versuchen.'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section class="learning-data-settings settings-card surface" aria-label="Lerndaten verwalten" :aria-busy="pending">
    <h3>Lerndaten</h3>
    <p class="settings-description">Änderungen an Sensoren, Pumpenaktor oder Konfiguration erhalten deine Lerndaten. Wenn bisherige Muster nicht mehr zur Anlage passen, kannst du sie hier gezielt zurücksetzen.</p>
    <p class="subtle">Gelöscht werden Tagesprofile und Heatmap, Lernproben, gelernte Schwelle und Importfortschritt dieses Systems. Freigabezeiten, Betriebsart, Tageszähler und die HA-Recorder-Historie bleiben erhalten.</p>
    <p class="subtle">Danach beginnt das Live-Lernen neu. Auch nach einem Neustart wird alte Historie nicht automatisch erneut importiert. Über „HA-Historie erneut einlesen“ auf der Übersicht kannst du sie wieder übernehmen.</p>
    <p v-if="entry.settings.mode === 'active'" class="calendar-hint">Die Steuerung bleibt aktiv. Bedarfsstarts bleiben möglich; Musterstarts benötigen erst wieder eine ausreichende Lernbasis.</p>
    <p v-else class="subtle">Monitoring bleibt aktiv: Es werden keine automatischen Schaltbefehle freigegeben.</p>
    <p v-if="disabled" role="status">Zurücksetzen ist bei unterbrochener Verbindung pausiert.</p>
    <button v-if="!confirming" ref="resetButton" type="button" class="secondary-button" :disabled="disabled || !resetLearning" @click="ask">Lerndaten zurücksetzen</button>
    <div v-else class="reset-confirmation" role="group" aria-label="Zurücksetzen bestätigen">
      <p><strong>Lerndaten für „{{ entry.title }}“ unwiderruflich löschen?</strong> Ein laufender Historienimport wird abgebrochen.</p>
      <div class="button-group">
        <button ref="cancelButton" type="button" class="secondary-button" :disabled="pending" @click="cancel">Abbrechen</button>
        <button type="button" class="primary-button" :disabled="pending || disabled || !resetLearning" @click="reset">{{ pending ? 'Wird zurückgesetzt …' : 'Lerndaten endgültig löschen' }}</button>
      </div>
    </div>
    <p v-if="message" role="status" class="success-message">{{ message }}</p>
    <p v-if="error" role="alert" class="error-message">{{ error }}</p>
  </section>
</template>

<style scoped>
.button-group { display: flex; flex-wrap: wrap; justify-content: flex-start; gap: 8px; margin-top: 12px; }
.button-group button { flex: 0 1 auto; max-width: 100%; font-size: 15px; }
.reset-confirmation { margin-top: 16px; }
</style>
