// ============ ФОРМА ЗАЯВКИ ============
const form = document.getElementById('booking-form');
const msg  = document.getElementById('form-msg');
const btn  = document.getElementById('submit-btn');

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.textContent = '';
  msg.className = 'form__msg';

  const fd = new FormData(form);
  const name  = (fd.get('name') || '').toString().trim();
  const phone = (fd.get('phone') || '').toString().trim();

  if (name.length < 2) return showErr('Укажите имя');
  if (phone.replace(/\D/g, '').length < 10) return showErr('Укажите корректный телефон');

  btn.disabled = true;
  const original = btn.textContent;
  btn.textContent = 'Отправляем…';

  try {
    const res = await fetch(form.action, { method: 'POST', body: fd });
    const data = await res.json();
    if (data.success) {
      form.reset();
      msg.textContent = 'Заявка отправлена! Перезвоним в течение 15 минут.';
      msg.className = 'form__msg ok';
    } else {
      showErr('Не удалось отправить. Позвоните нам напрямую.');
    }
  } catch {
    showErr('Ошибка сети. Позвоните нам напрямую.');
  } finally {
    btn.disabled = false;
    btn.textContent = original;
  }
});

function showErr(text) {
  msg.textContent = text;
  msg.className = 'form__msg err';
}

// ============ МАСКА ТЕЛЕФОНА ============
const phoneInput = document.getElementById('phone');
phoneInput?.addEventListener('input', () => {
  let digits = phoneInput.value.replace(/\D/g, '').slice(0, 11);
  if (digits.startsWith('8')) digits = '7' + digits.slice(1);
  if (!digits.startsWith('7') && digits.length) digits = '7' + digits;
  let out = '+7';
  if (digits.length > 1) out += ' (' + digits.slice(1, 4);
  if (digits.length >= 5) out += ') ' + digits.slice(4, 7);
  if (digits.length >= 8) out += '-' + digits.slice(7, 9);
  if (digits.length >= 10) out += '-' + digits.slice(9, 11);
  phoneInput.value = out;
});