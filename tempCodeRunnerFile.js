
eyeIcon.addEventListener("click", () => {
  eyeIcon.classList.toggle("fa-eye-slash");
  if (eyeIcon.classList.contains("fa-eye-slash")) {
    passwordEl.type = "text";
  } else {
    passwordEl.type = "password";
  }
});