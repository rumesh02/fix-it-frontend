/*
 * Holds a <Form> that is sent before React has loaded. Without this the browser would send it by itself, with a
 * password typed into it in the page's address. React, which may be half ready, doesn't get to see it either: <Form>
 * sends it again, and it must not go out twice.
 */
const SCRIPT = `document.addEventListener("submit", function (event) {
  var form = event.target;
  if (!form.hasAttribute("data-early-submit") || form.isReady) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  form.sentEarly = true;
}, true);`;

/**
 * In the page itself, before any form: pages are built ahead of time, so on a slow connection a form can be filled in
 * and sent before React is there. <Form> then sends it properly as soon as it can.
 */
export function EarlySubmitScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
