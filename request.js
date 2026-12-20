const form = document.querySelector('#request');
const dateField = form.elements.day;
const today = new Date();
dateField.min = new Date(today.getTime() - today.getTimezoneOffset() * 60_000).toISOString().slice(0,10);

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const rawDate = data.get('day');
  const time = data.get('time');
  const date = rawDate ? rawDate.split('-').reverse().join('.') : '';
  const text = [
    `Здравствуйте! Хочу записаться в ${form.dataset.brand}.`,
    `Услуга: ${data.get('service')}.`,
    date || time ? `Удобно: ${[date,time].filter(Boolean).join(', ')}.` : '',
    data.get('details').trim(),
    'Подскажите стоимость и подтвердите, пожалуйста, время.',
  ].filter(Boolean).join('\n');
  const url = new URL(form.dataset.contact);
  if (url.hostname === 'wa.me') {
    url.searchParams.set('text',text);
  } else {
    const status=form.querySelector('.appointment-message');
    status.hidden=false;
    status.textContent='Текст заявки можно скопировать в открывшийся чат: ' + text;
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => {
      status.textContent='Текст скопирован. Вставьте его в открывшийся чат.';
    }).catch(() => {});
  }
  window.open(url,'_blank','noopener,noreferrer');
});
