// ===================================================
// Assignment 3: Login + Registration with validation
// ===================================================

// ---- Correct credentials (demo only; real sites check on a server) ----
const CORRECT_USERNAME = "admin";
const CORRECT_PASSWORD = "Admin@123";

// ---- Get elements ----
const loginSection    = document.getElementById("loginSection");
const registerSection = document.getElementById("registerSection");
const successSection  = document.getElementById("successSection");

const loginForm = document.getElementById("loginForm");
const loginMsg  = document.getElementById("loginMsg");
const regForm   = document.getElementById("regForm");

// ---------------- LOGIN ----------------
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();                                  // stop page reload

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  // 1. Empty check
  if (username === "" || password === "") {
    showLoginError("Please enter both username and password.");
    return;
  }

  // 2. Correct or not
  if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
    loginMsg.className = "msg success";
    loginMsg.textContent = "Login successful!";
    // show registration form, hide login
    setTimeout(function () {
      loginSection.classList.add("hidden");
      registerSection.classList.remove("hidden");
      loginForm.reset();
      loginMsg.textContent = "";
    }, 600);
  } else {
    showLoginError("Invalid username or password. Try again.");
  }
});

function showLoginError(text) {
  loginMsg.className = "msg";
  loginMsg.textContent = text;
  loginSection.classList.remove("shake");
  void loginSection.offsetWidth;                       // restart animation
  loginSection.classList.add("shake");
}

// Show / hide password
document.getElementById("showPwd").addEventListener("change", function () {
  document.getElementById("password").type = this.checked ? "text" : "password";
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", function () {
  regForm.reset();
  clearAllErrors();
  registerSection.classList.add("hidden");
  loginSection.classList.remove("hidden");
});

// ---------------- VALIDATION HELPERS ----------------
function setError(id, message) {
  document.getElementById(id + "Err").textContent = message;
  const el = document.getElementById(id);
  if (el) { el.classList.add("invalid"); el.classList.remove("valid"); }
  return false;
}

function setOk(id) {
  document.getElementById(id + "Err").textContent = "";
  const el = document.getElementById(id);
  if (el) { el.classList.remove("invalid"); el.classList.add("valid"); }
  return true;
}

function clearAllErrors() {
  document.querySelectorAll(".err").forEach(function (s) { s.textContent = ""; });
  document.querySelectorAll(".invalid, .valid").forEach(function (el) {
    el.classList.remove("invalid", "valid");
  });
}

// ---------------- FIELD VALIDATORS (regular expressions) ----------------
function validateName() {
  const v = document.getElementById("fullName").value.trim();
  if (v === "") return setError("fullName", "Name is required.");
  if (!/^[A-Za-z ]+$/.test(v)) return setError("fullName", "Only letters and spaces are allowed.");
  if (v.length < 3) return setError("fullName", "Name must be at least 3 characters.");
  return setOk("fullName");
}

function validateEmail() {
  const v = document.getElementById("email").value.trim();
  if (v === "") return setError("email", "Email is required.");
  if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v)) return setError("email", "Enter a valid email address.");
  return setOk("email");
}

function validatePhone() {
  const v = document.getElementById("phone").value.trim();
  if (v === "") return setError("phone", "Mobile number is required.");
  if (!/^[6-9][0-9]{9}$/.test(v)) return setError("phone", "Enter a valid 10 digit number starting with 6-9.");
  return setOk("phone");
}

function validateDob() {
  const v = document.getElementById("dob").value;
  if (v === "") return setError("dob", "Date of birth is required.");
  const dob = new Date(v);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
  if (dob > today) return setError("dob", "Date of birth cannot be in the future.");
  if (age < 18) return setError("dob", "You must be at least 18 years old.");
  return setOk("dob");
}

function validatePassword() {
  const v = document.getElementById("regPassword").value;
  if (v === "") return setError("regPassword", "Password is required.");
  if (v.length < 8) return setError("regPassword", "Minimum 8 characters.");
  if (!/[A-Z]/.test(v)) return setError("regPassword", "Add at least one uppercase letter.");
  if (!/[a-z]/.test(v)) return setError("regPassword", "Add at least one lowercase letter.");
  if (!/[0-9]/.test(v)) return setError("regPassword", "Add at least one digit.");
  if (!/[^A-Za-z0-9]/.test(v)) return setError("regPassword", "Add at least one special symbol.");
  return setOk("regPassword");
}

function validateConfirm() {
  const p = document.getElementById("regPassword").value;
  const c = document.getElementById("confirmPassword").value;
  if (c === "") return setError("confirmPassword", "Please confirm your password.");
  if (p !== c) return setError("confirmPassword", "Passwords do not match.");
  return setOk("confirmPassword");
}

function validateGender() {
  const chosen = document.querySelector('input[name="gender"]:checked');
  if (!chosen) return setError("gender", "Please select a gender.");
  return setOk("gender");
}

function validateCity() {
  if (document.getElementById("city").value === "") return setError("city", "Please select a city.");
  return setOk("city");
}

function validateAddress() {
  const v = document.getElementById("address").value.trim();
  if (v === "") return setError("address", "Address is required.");
  if (v.length < 10) return setError("address", "Address must be at least 10 characters.");
  return setOk("address");
}

function validateTerms() {
  if (!document.getElementById("terms").checked) return setError("terms", "You must accept the terms.");
  return setOk("terms");
}

// ---- Live validation while the user types / leaves a field ----
document.getElementById("fullName").addEventListener("blur", validateName);
document.getElementById("email").addEventListener("blur", validateEmail);
document.getElementById("phone").addEventListener("blur", validatePhone);
document.getElementById("phone").addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");      // allow digits only
});
document.getElementById("dob").addEventListener("change", validateDob);
document.getElementById("regPassword").addEventListener("input", validatePassword);
document.getElementById("confirmPassword").addEventListener("input", validateConfirm);
document.getElementById("city").addEventListener("change", validateCity);
document.getElementById("address").addEventListener("blur", validateAddress);

// ---------------- SUBMIT ----------------
regForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // run every validator (not short-circuited so all errors show at once)
  const results = [
    validateName(), validateEmail(), validatePhone(), validateDob(),
    validatePassword(), validateConfirm(), validateGender(),
    validateCity(), validateAddress(), validateTerms()
  ];

  if (results.includes(false)) {
    const firstBad = document.querySelector(".invalid");
    if (firstBad) firstBad.focus();
    return;
  }

  showSummary();
});

document.getElementById("resetBtn").addEventListener("click", function () {
  setTimeout(clearAllErrors, 0);
});

// ---------------- SUCCESS SUMMARY ----------------
function showSummary() {
  const data = [
    ["Full Name", document.getElementById("fullName").value.trim()],
    ["Email",     document.getElementById("email").value.trim()],
    ["Mobile",    document.getElementById("phone").value.trim()],
    ["Date of Birth", document.getElementById("dob").value],
    ["Gender",    document.querySelector('input[name="gender"]:checked').value],
    ["City",      document.getElementById("city").value],
    ["Address",   document.getElementById("address").value.trim()]
  ];

  const table = document.getElementById("summary");
  table.innerHTML = "";
  data.forEach(function (row) {
    const tr = document.createElement("tr");
    const th = document.createElement("td");
    const td = document.createElement("td");
    th.textContent = row[0];
    td.textContent = row[1];                           // textContent avoids HTML injection
    tr.appendChild(th);
    tr.appendChild(td);
    table.appendChild(tr);
  });

  registerSection.classList.add("hidden");
  successSection.classList.remove("hidden");
}

document.getElementById("backBtn").addEventListener("click", function () {
  regForm.reset();
  clearAllErrors();
  successSection.classList.add("hidden");
  registerSection.classList.remove("hidden");
});
