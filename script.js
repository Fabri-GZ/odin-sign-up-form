 const password = document.getElementById('password');
    const confirm = document.getElementById('confirm-password');
    const error = document.getElementById('error');

    function checkPasswords() {
      if (confirm.value && password.value !== confirm.value) {
        error.classList.remove('hidden');
        confirm.setCustomValidity('Passwords do not match');
      } else {
        error.classList.add('hidden');
        confirm.setCustomValidity('');
      }
    }

password.addEventListener('input', checkPasswords);
confirm.addEventListener('input', checkPasswords);