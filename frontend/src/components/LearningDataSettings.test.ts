import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import LearningDataSettings from './LearningDataSettings.vue'
import { entry } from '../test/fixtures'

describe('learning data settings', () => {
  it('moves keyboard focus to cancellation and back to the reset action', async () => {
    const wrapper = mount(LearningDataSettings, { attachTo: document.body, props: { entry: entry(), resetLearning: vi.fn() } })
    await wrapper.get('button').trigger('click')
    expect(document.activeElement).toBe(wrapper.get('[role=group] .secondary-button').element)
    await wrapper.get('[role=group] .secondary-button').trigger('click')
    expect(document.activeElement).toBe(wrapper.get('button').element)
    wrapper.unmount()
  })
  it('explains retained settings, live learning and explicit history import before confirmation', async () => {
    const resetLearning = vi.fn()
    const wrapper = mount(LearningDataSettings, { props: { entry: entry(), resetLearning } })
    expect(wrapper.text()).toContain('Änderungen an Sensoren, Pumpenaktor oder Konfiguration erhalten deine Lerndaten')
    expect(wrapper.text()).toContain('HA-Recorder-Historie bleiben erhalten')
    expect(wrapper.text()).toContain('alte Historie nicht automatisch erneut importiert')
    expect(wrapper.text()).toContain('Monitoring bleibt aktiv')
    await wrapper.get('button').trigger('click')
    expect(wrapper.get('[role=group]').text()).toContain('Test-Zirkulation')
    expect(wrapper.text()).toContain('Historienimport wird abgebrochen')
    expect(resetLearning).not.toHaveBeenCalled()
    await wrapper.get('[role=group] button').trigger('click')
    expect(wrapper.find('[role=group]').exists()).toBe(false)
    expect(resetLearning).not.toHaveBeenCalled()
  })

  it('resets the selected system only after confirmation and blocks duplicate requests', async () => {
    let finish!: () => void
    const resetLearning = vi.fn(() => new Promise<void>(resolve => { finish = resolve }))
    const wrapper = mount(LearningDataSettings, { props: { entry: entry(), resetLearning } })
    await wrapper.get('button').trigger('click')
    await wrapper.get('.primary-button').trigger('click')
    expect(resetLearning).toHaveBeenCalledExactlyOnceWith('synthetic-entry')
    expect(wrapper.get('.primary-button').text()).toContain('Wird zurückgesetzt')
    expect(wrapper.get('.primary-button').attributes('disabled')).toBeDefined()
    expect(wrapper.get('[role=group] .secondary-button').attributes('disabled')).toBeDefined()
    await wrapper.get('.primary-button').trigger('click')
    expect(resetLearning).toHaveBeenCalledTimes(1)
    finish(); await flushPromises()
    expect(wrapper.get('[role=status]').text()).toContain('Das Live-Lernen beginnt neu')
    expect(wrapper.find('[role=group]').exists()).toBe(false)
  })

  it('shows a safe failure and allows retry without claiming that deletion failed', async () => {
    const resetLearning = vi.fn().mockRejectedValueOnce(new Error('private payload')).mockResolvedValueOnce(undefined)
    const wrapper = mount(LearningDataSettings, { props: { entry: entry(), resetLearning } })
    await wrapper.get('button').trigger('click')
    await wrapper.get('.primary-button').trigger('click'); await flushPromises()
    expect(wrapper.get('[role=alert]').text()).toContain('Zurücksetzen konnte nicht bestätigt werden')
    expect(wrapper.text()).not.toContain('private payload')
    expect(wrapper.get('.primary-button').attributes('disabled')).toBeUndefined()
    await wrapper.get('.primary-button').trigger('click'); await flushPromises()
    expect(wrapper.find('[role=alert]').exists()).toBe(false)
    expect(wrapper.get('[role=status]').text()).toContain('zurückgesetzt')
  })

  it('blocks deletion while offline, including an already opened confirmation', async () => {
    const resetLearning = vi.fn()
    const wrapper = mount(LearningDataSettings, { props: { entry: entry(), resetLearning, disabled: true } })
    expect(wrapper.get('button').attributes('disabled')).toBeDefined()
    expect(wrapper.get('[role=status]').text()).toContain('pausiert')
    await wrapper.setProps({ disabled: false })
    await wrapper.get('button').trigger('click')
    await wrapper.setProps({ disabled: true })
    await wrapper.get('.primary-button').trigger('click')
    expect(resetLearning).not.toHaveBeenCalled()
    expect(wrapper.get('.primary-button').attributes('disabled')).toBeDefined()
  })

  it('warns about active demand control and disables an unavailable connection handler', () => {
    const value = entry(); value.settings.mode = 'active'
    const wrapper = mount(LearningDataSettings, { props: { entry: value } })
    expect(wrapper.text()).toContain('Bedarfsstarts bleiben möglich')
    expect(wrapper.text()).toContain('Musterstarts benötigen erst wieder eine ausreichende Lernbasis')
    expect(wrapper.get('button').attributes('disabled')).toBeDefined()
  })
})
