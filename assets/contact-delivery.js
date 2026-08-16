(function () {
  'use strict';

  const inbox = 'info@cuadradodeficonsulting.com';
  const endpoint = 'https://formsubmit.co/ajax/' + encodeURIComponent(inbox);

  function normalize(payload) {
    return Object.fromEntries(Object.entries(payload || {}).map(([key, value]) => [
      key,
      String(value == null ? '' : value).trim().slice(0, 4000)
    ]));
  }

  async function submit(payload, options) {
    const fields = normalize(payload);
    const subject = String(options?.subject || fields._subject || 'Website inquiry').slice(0, 180);
    const response = await fetch(endpoint, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        ...fields,
        _subject: subject,
        _template: 'table',
        _honey: ''
      })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success === false || result.success === 'false') {
      throw new Error(result.message || 'The form delivery service did not confirm receipt.');
    }
    return result;
  }

  function mailto(subject, body) {
    return 'mailto:' + inbox +
      '?subject=' + encodeURIComponent(String(subject || 'Website inquiry')) +
      '&body=' + encodeURIComponent(String(body || ''));
  }

  window.CuadradoForms = Object.freeze({ inbox, submit, mailto });
})();
