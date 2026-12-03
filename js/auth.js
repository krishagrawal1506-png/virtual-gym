// ===== auth.js: registration and login =====
// NOTE: This is a BASIC DEMO for a college project.
// Saving passwords in Local Storage is NOT secure and must never be
// used in a real website. Real sites use a server and encrypted passwords.

// ---------- Helper: get all registered users from Local Storage ----------
function getUsers() {
  var data = localStorage.getItem("gymUsers");
  if (data) {
    return JSON.parse(data);
  }
  return [];   // no users yet
}

// ---------- Helper: save users array to Local Storage as JSON ----------
function saveUsers(users) {
  localStorage.setItem("gymUsers", JSON.stringify(users));
}

// ---------- Helper: show an error under an input ----------
function showError(errorId, message) {
  document.getElementById(errorId).textContent = message;
}

// ---------- Helper: check email format ----------
function isValidEmail(email) {
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

// =====================================================
// REGISTRATION
// =====================================================
var registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("fullName").value.trim();
    var email = document.getElementById("email").value.trim().toLowerCase();
    var password = document.getElementById("password").value;
    var confirm = document.getElementById("confirmPassword").value;
    var valid = true;

    // clear old messages
    showError("nameError", "");
    showError("emailError", "");
    showError("passwordError", "");
    showError("confirmError", "");
    document.getElementById("formMsg").textContent = "";

    // validate each field
    if (name.length < 3) {
      showError("nameError", "Name must be at least 3 characters.");
      valid = false;
    }
    if (!isValidEmail(email)) {
      showError("emailError", "Please enter a valid email address.");
      valid = false;
    }
    if (password.length < 6) {
      showError("passwordError", "Password must be at least 6 characters.");
      valid = false;
    }
    if (confirm !== password || confirm === "") {
      showError("confirmError", "Passwords do not match.");
      valid = false;
    }

    if (!valid) {
      return;   // stop here if anything is wrong
    }

    // check if email is already registered
    var users = getUsers();
    var exists = users.find(function (user) {
      return user.email === email;
    });

    if (exists) {
      showError("emailError", "This email is already registered.");
      return;
    }

    // save the new user
    users.push({ name: name, email: email, password: password });
    saveUsers(users);

    document.getElementById("formMsg").textContent = "Account created! Redirecting to login...";
    registerForm.reset();

    // go to login page after 1.5 seconds
    setTimeout(function () {
      window.location.href = "login.html";
    }, 1500);
  });
}

// =====================================================
// LOGIN
// =====================================================
var loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("loginEmail").value.trim().toLowerCase();
    var password = document.getElementById("loginPassword").value;
    var remember = document.getElementById("rememberMe").checked;
    var valid = true;

    showError("loginEmailError", "");
    showError("loginPasswordError", "");
    document.getElementById("loginMsg").textContent = "";

    if (!isValidEmail(email)) {
      showError("loginEmailError", "Please enter a valid email address.");
      valid = false;
    }
    if (password === "") {
      showError("loginPasswordError", "Please enter your password.");
      valid = false;
    }
    if (!valid) {
      return;
    }

    // look for a user with the same email and password
    var users = getUsers();
    var foundUser = users.find(function (user) {
      return user.email === email && user.password === password;
    });

    if (!foundUser) {
      document.getElementById("loginMsg").textContent = "Wrong email or password.";
      return;
    }

    // save the logged-in user (without the password)
    var currentUser = JSON.stringify({ name: foundUser.name, email: foundUser.email });

    if (remember) {
      localStorage.setItem("gymCurrentUser", currentUser);     // stays after closing browser
    } else {
      sessionStorage.setItem("gymCurrentUser", currentUser);   // removed when browser closes
    }

    window.location.href = "dashboard.html";
  });
}
