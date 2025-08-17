function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // Valid credentials
  const validUser = "Ravi";
  const validPass = "1234";

  if (username === validUser && password === validPass) {
    // Redirect to portfolio page
    window.location.href = "portfolio.html";
  } else {
    const message = document.getElementById("message");
    message.style.color = "red";
    message.textContent = "❌ Invalid username or password";
  }
}
