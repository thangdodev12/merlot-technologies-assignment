import '@testing-library/jest-dom/vitest'

// With `globals: true`, Testing Library unmounts rendered trees after each test by itself.

/**
 * jsdom does not implement the modal methods of <dialog>.
 * This stub covers what the app relies on: the `open` attribute and the `close` event.
 * Focus trapping and the top layer are left to real browsers.
 */
if (typeof HTMLDialogElement !== 'undefined' && !HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '')
  }
}
if (typeof HTMLDialogElement !== 'undefined' && !HTMLDialogElement.prototype.close) {
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    if (!this.hasAttribute('open')) return
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
}
