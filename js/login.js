function login() {
  const user = document.getElementById("username").value.toLowerCase();
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    alert("Login successful");
  } else {
    alert("Invalid credentials");
  }
}
