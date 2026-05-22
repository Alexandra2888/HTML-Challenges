// select element
const button = document.getElementById("show-password");
const passwordInput = document.getElementById("password");

// add event listener

button.addEventListener("click", () => {
  const isPressed = button.getAttribute("aria-pressed") === "true";
  const newPressed = !isPressed;

  button.setAttribute("aria-pressed", String(newPressed));
  passwordInput.type = newPressed ? "text" : "password";
});
