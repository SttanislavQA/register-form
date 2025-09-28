const registerButton = document.querySelector('.register-form')
const loginButton = document.querySelector('.log-in-form')


if (registerButton) {
  registerButton.addEventListener('click', function() {
    window.location.href = 'register.html'
  })
}

if (loginButton) {
  loginButton.addEventListener('click', function() {
    window.location.href = 'login.html'
  })
}

