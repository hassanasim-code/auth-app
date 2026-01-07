function signup() {
  const user = document.getElementById("newUser").value;
  const pass = document.getElementById("newPass").value;

  if (user && pass) {
    alert(`User ${user} registered successfully`);
  } else {
    alert("Please enter username and password");
  }
}
