
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#order form');
  const successMessage = document.getElementById('form-success');

  if (!form || !successMessage) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Перевірка обов'язкових полів
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Показ повідомлення
    successMessage.classList.remove('hidden');

    // Очищення форми
    form.reset();

    // Прокручування до повідомлення
    successMessage.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  });
});
