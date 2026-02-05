function saveForm(event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value;
  const jobTitle = document.getElementById("jobTitle").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const userData = { fullName, jobTitle, email, password };
  localStorage.setItem("userFullData", JSON.stringify(userData));
  alert("Registration successful!");

  globalThis.location.href = "../index.html";
}
