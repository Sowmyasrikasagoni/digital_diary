document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const userData = JSON.parse(localStorage.getItem(username));

  if (userData && userData.password === password) {
    sessionStorage.setItem("username", username);
    window.location.href = "diary.html";
  } else {
    alert("Invalid credentials");
  }
});