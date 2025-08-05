window.addEventListener("DOMContentLoaded", () => {
  const username = sessionStorage.getItem("username");
  const container = document.getElementById("entryContainer");

  if (!username) {
    container.innerHTML = "<p>You are not logged in.</p>";
    return;
  }

  const userData = JSON.parse(localStorage.getItem(username)) || { entries: {} };
  const entries = userData.entries;

  if (!entries || Object.keys(entries).length === 0) {
    container.innerHTML = "<p>No entries found.</p>";
    return;
  }

  Object.entries(entries).forEach(([date, content]) => {
    const div = document.createElement("div");
    div.className = "entry";
    div.innerHTML = `
      <h3>${date}</h3>
      <p>${content}</p>
      <button onclick="deleteEntry('${date}')">Delete</button>
    `;
    container.appendChild(div);
  });
});

function deleteEntry(date) {
  const username = sessionStorage.getItem("username");
  const userData = JSON.parse(localStorage.getItem(username));
  delete userData.entries[date];
  localStorage.setItem(username, JSON.stringify(userData));
  location.reload();
}