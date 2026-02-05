function login(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  console.log(email, password);

  const userData = JSON.parse(localStorage.getItem("userFullData"));
  console.log(userData);
  if (email === userData.email && password === userData.password) {
    alert("Login successful!");
    globalThis.location.href = "/pages/home.html";
  } else {
    alert("Invalid email or password.");
  }
}
