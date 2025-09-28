const loginForm = document.querySelector('.login')
const usersArr = JSON.parse(localStorage.users)

loginForm.onsubmit = function() {
  if (usersArr.some(user => user.username === loginForm.name.username)) {
    window.location.replace('private.html')
  }
}
