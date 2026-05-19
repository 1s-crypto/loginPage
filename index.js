const theme = document.querySelector(".theme");
const icon = document.querySelector(".icon");
const eyeIcon = document.querySelector(".pass-icon");
const body = document.body;
const passwordEl = document.getElementById("password");


theme.addEventListener("click", () => {
  body.classList.toggle("dark");
  icon.classList.toggle("fa-moon");
});

eyeIcon.addEventListener("click", () => {
  eyeIcon.classList.toggle("fa-eye");
  eyeIcon.classList.toggle("fa-eye-slash");
  if (eyeIcon.classList.contains("fa-eye")) {
    passwordEl.type = "text";
  } else {
    passwordEl.type = "password";
  }
});

