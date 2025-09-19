
  const togglePassword = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('passwordInput');
  const eyeIcon = document.getElementById('eyeIcon');

  togglePassword.addEventListener('click', function () {
    // Check the current type of the input
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    
    // Toggle the input type
    passwordInput.setAttribute('type', type);
    
    // Toggle the eye icon class
    if (type === 'text') {
      eyeIcon.classList.remove('fa-eye');
      eyeIcon.classList.add('fa-eye-slash');
    } else {
      eyeIcon.classList.remove('fa-eye-slash');
      eyeIcon.classList.add('fa-eye');
    }
  });
