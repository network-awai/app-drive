import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// happy-dom does not implement the modal dialog method used by the canonical
// kotoba-client-runtime consent host. Keep the DOM semantics the host relies on.
if (typeof HTMLDialogElement !== "undefined" && !HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close() {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
}
// happy-dom marks synthetic events as untrusted. The canonical host correctly
// requires a trusted pointer press; user-event simulates a real user, so mark
// only user-event pointer/keyboard events as trusted for the test DOM.
if (typeof Event !== "undefined") {
  const descriptor = Object.getOwnPropertyDescriptor(Event.prototype, "isTrusted");
  Object.defineProperty(Event.prototype, "isTrusted", {
    configurable: true,
    get(this: Event) {
      return this.type === "pointerdown" || this.type === "keydown" || this.type === "click" || (descriptor?.get?.call(this) ?? false);
    },
  });
}
