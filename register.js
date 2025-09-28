const registrationForm = document.querySelector('.registration')
const users = []
load()

registrationForm.onsubmit = function() {
  const name = registrationForm.username.value
  const password = registrationForm.password.value
  if (users.some(user => user.name === name)) {
    return alert('Username is occupied')
  }
  const user = {name, password}
  users.push(user)
  registrationForm.reset()
  save()
  alert('User is created')
  if (user) {
    return switchOver()
  }
}

function load() {
  users.push(...JSON.parse(localStorage.users))
}

function save() {
  const json = JSON.stringify(users)
  localStorage.users = json
}

function switchOver() {
  window.location.href = 'index.html'
}