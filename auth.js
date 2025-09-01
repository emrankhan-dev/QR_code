const SUPABASE_URL = 'https://ifrymmtxgwyqsjbjbtqh.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlmcnltbXR4Z3d5cXNqYmpidHFoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDkwOTc5NzAsImV4cCI6MjA2NDY3Mzk3MH0.USlmvGPuz0vUUM3njZ9nYxlyvFPvOXEua569Ke-zwo4'
const client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

client.auth.getSession().then(({ data: { session } }) => {
    if (session) {
        showLoggedInView()
    } else {
        showLoggedOutView()
    }
})

// UI-El 
const loginFormEl = document.getElementById("login-form")
const loginEmailEl = document.getElementById("login-email")
const loginPasswordEl = document.getElementById("login-password")
const showLoginEl = document.getElementById("show-login")

const signUpFormEl = document.getElementById("signup-form")
const signUpEmailEl = document.getElementById("signup-email")
const signUpPasswordEl = document.getElementById("signup-password")
const showSignupEl = document.getElementById("show-signup")
const messageEl = document.getElementById("message")

const welcomePageEl = document.getElementById("welcome-page")
const authPageEl = document.getElementById("auth-page")
const logoutBtnEl = document.getElementById("logout-btn")
const forgotEl = document.getElementById("forgot")
const backToLoginEl = document.getElementById("back-to-login")

const resetFormEl = document.getElementById("reset-form")
const resetEmailEl = document.getElementById("reset-email")

const welcomeContainerEl = document.getElementById('welcome-container')

// Functions 
function showLoggedInView() {
    welcomePageEl.style.display = "flex"
    authPageEl.style.display = "none"
}

function showLoggedOutView() {
    welcomePageEl.style.display = "none"
    authPageEl.style.display = "block"
}

// Login to Signup UI 
showSignupEl.addEventListener("click", function () {
    signUpFormEl.style.display = "flex"
    loginFormEl.style.display = "none"
    console.log("Signup Clicked!")
})

showLoginEl.addEventListener("click", function () {
    signUpFormEl.style.display = "none"
    loginFormEl.style.display = "flex"
})

// show message for dark theme
function showMessage(text, type = "success") {
    messageEl.textContent = text
    messageEl.className = `text-sm text-center mb-4 ${
        type === "error" 
            ? "text-red-400" 
            : "text-green-500"
    }`

    setTimeout(() => {
        messageEl.textContent = ""
    }, 5000)
}


// Signup 
signUpFormEl.addEventListener("submit", async function (event) {
    event.preventDefault()
    const email = signUpEmailEl.value
    const password = signUpPasswordEl.value

    const { data, error } = await client.auth.signUp({
        email: email,
        password: password
    })

    if (error) {
        alert("Error:" + error.message)
        return
    }

    showMessage(`Signup successful! A confirmation email was sent to ${email}.`, "success")

    signUpFormEl.style.display = "none"
    loginFormEl.style.display = "flex"
})

// Signin 
loginFormEl.addEventListener("submit", async function (event) {
    event.preventDefault()
    const email = loginEmailEl.value
    const password = loginPasswordEl.value

    const { data, error } = await client.auth.signInWithPassword({
        email: email,
        password: password

    })

    if (error) {
        alert("Error:" + error.message)
        return
    }
    welcomePageEl.style.display = "flex"
    authPageEl.style.display = "none"
})

// Forgot Form 
forgotEl.addEventListener("click", function () {
    resetFormEl.style.display = "flex"
    loginFormEl.style.display = "none"
})

backToLoginEl.addEventListener("click", function () {
    resetFormEl.style.display = "none"
    loginFormEl.style.display = "flex"
})
// Logout 
logoutBtnEl.addEventListener("click", async function () {
    const { error } = await client.auth.signOut()

    if (error) {
        showMessage("Error logging out: " + error.message, "error")
        return
    }
    welcomePageEl.style.display = "none"
    authPageEl.style.display = "block"
})

// Reset form 
resetFormEl.addEventListener("submit", async function (event) {
    event.preventDefault()
    console.log("reset!")
    const email = resetEmailEl.value
    const { error } = await client.auth.resetPasswordForEmail(email, {
        redirectTo: "https://aesthetic-puppy-524912.netlify.app/"
    })

    showMessage(`Reset link is sent to ${email}.`, "success")
    resetEmailEl.innerHTML = ""
})