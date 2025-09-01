
const logInBtn = document.getElementById('login-btn')
const signUpBtn = document.getElementById('signup-btn')


signUpBtn.addEventListener('click', function() {
    console.log('Click btn')
    window.location.href = './signup.html'
})

logInBtn.addEventListener('click', function() {
    console.log('Click btn')
    window.location.href = './login.html'
})