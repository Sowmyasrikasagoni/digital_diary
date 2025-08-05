document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("newUsername").value;
  const password = document.getElementById("newPassword").value;

  if (localStorage.getItem(username)) {
    alert("Username already exists");
  } else {
    localStorage.setItem(username, JSON.stringify({ password: password, entries: {} }));
    alert("Account created successfully");
    window.location.href = "index.html";
  }
});