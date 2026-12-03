// ===== script.js: code shared by all pages =====

// ---------- Get the logged-in user (or null) ----------
// The user is saved in localStorage (Remember Me) or sessionStorage.
function getCurrentUser() {
  var data = localStorage.getItem("gymCurrentUser") || sessionStorage.getItem("gymCurrentUser");
  if (data) {
    return JSON.parse(data);   // convert JSON text back to an object
  }
  return null;
}

// ---------- Logout: remove the saved user and go to home ----------
function logout() {
  localStorage.removeItem("gymCurrentUser");
  sessionStorage.removeItem("gymCurrentUser");
  window.location.href = "index.html";
}

// ---------- Change the Login link to Logout if user is logged in ----------
function updateNavbar() {
  var authLink = document.getElementById("authLink");
  var user = getCurrentUser();

  if (authLink && user) {
    authLink.textContent = "Logout";
    authLink.href = "#";
    authLink.addEventListener("click", function (event) {
      event.preventDefault();
      logout();
    });
  }
}

// ---------- Mobile menu open / close ----------
function setupMenu() {
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");

  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}

// ---------- Show current year in footer ----------
function setYear() {
  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

// ---------- Contact form validation (home page only) ----------
function setupContactForm() {
  var form = document.getElementById("contactForm");
  if (!form) {
    return;   // this page has no contact form
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading

    var name = document.getElementById("cName").value.trim();
    var email = document.getElementById("cEmail").value.trim();
    var message = document.getElementById("cMessage").value.trim();
    var valid = true;

    // clear old messages
    document.getElementById("cNameError").textContent = "";
    document.getElementById("cEmailError").textContent = "";
    document.getElementById("cMessageError").textContent = "";
    document.getElementById("contactSuccess").textContent = "";

    if (name === "") {
      document.getElementById("cNameError").textContent = "Please enter your name.";
      valid = false;
    }
    if (email === "" || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      document.getElementById("cEmailError").textContent = "Please enter a valid email.";
      valid = false;
    }
    if (message.length < 10) {
      document.getElementById("cMessageError").textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    if (valid) {
      document.getElementById("contactSuccess").textContent = "Thank you, " + name + "! Your message has been sent (demo).";
      form.reset();
    }
  });
}

// ---------- Run everything when the page loads ----------
setupMenu();
updateNavbar();
setYear();
setupContactForm();
