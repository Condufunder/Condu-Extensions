// SPDX-License-Identifier: GPL-3.0-only
// Paperback 0.9 uses synchronous form sections and a selector for each action.
// Use one JSON value per preference. Each extension has its own state namespace.
function stored(key, fallback) {
  try {
    const raw = Application.getState(namespace + key)
    return raw == null ? fallback : JSON.parse(raw) ?? fallback
  } catch { return fallback }
}
function save(key, value) {
  Application.setState(JSON.stringify(value), namespace + key)
}
function section(id, header, items, footer) {
  return { id, header, footer, items, type: 'listSection', allowAddition: false,
    allowDeletion: false, allowReorder: false }
}
function item(type, id, title, extra = {}) {
  return { id, title, type, isHidden: false, isDisabled: false, ...extra }
}
class SettingsPage {
  constructor(title, build) {
    this.title = title
    this.build = build
    this.requiresExplicitSubmission = false
  }
  getSections() { return this.build(this) }
  reloadForm() {
    if (this.__underlying_formId) Application.formDidChange(this.__underlying_formId)
  }
  selector(id, run) {
    const name = 'change_' + id
    this[name] = async value => { await run(value); this.reloadForm() }
    return Application.Selector(this, name)
  }
  toggle(id, title, value, run) {
    return item('toggleRow', id, title, { value, onValueChange: this.selector(id, run) })
  }
  input(id, title, value, run) {
    return item('inputRow', id, title, { value, onValueChange: this.selector(id, run) })
  }
  button(id, title, run) {
    return item('buttonRow', id, title, { onSelect: this.selector(id, run) })
  }
  link(id, title, build, value) {
    return item('navigationRow', id, title, { form: new SettingsPage(title, build), value })
  }
  choice(id, title, choices, read, write, footer) {
    return this.link(id, title, inner => [
      section(id + '_options', title, choices.map(([key, label], i) => {
        const row = id + '_option_' + i
        return item('labelRow', row, label, {
          isSelectable: true,
          value: read() === key ? { symbol: 'checkmark', style: 'success' } : undefined,
          onSelect: inner.selector(row, async () => { await write(key); this.reloadForm() })
        })
      }), footer)
    ], choices.find(([key]) => read() === key)?.[1])
  }
}
