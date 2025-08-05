const diaryText = document.getElementById("diaryEntry");
const bgColorInput = document.getElementById("bgColor");
const textColorInput = document.getElementById("textColor");
const fontSizeInput = document.getElementById("fontSize");

window.addEventListener("DOMContentLoaded", () => {
  const username = sessionStorage.getItem("username");
  if (!username) return;

  const prefs = JSON.parse(localStorage.getItem("prefs_" + username)) || {
    bgColor: "#000000",
    textColor: "#ffffff",
    fontSize: "16px"
  };
  applyPreferences(prefs);
  bgColorInput.value = prefs.bgColor;
  textColorInput.value = prefs.textColor;
  fontSizeInput.value = prefs.fontSize;

  const today = new Date().toISOString().split("T")[0];
  const userData = JSON.parse(localStorage.getItem(username));
  if (userData.entries[today]) {
    diaryText.value = userData.entries[today];
  }
});

function applyPreferences(prefs) {
  diaryText.style.backgroundColor = prefs.bgColor;
  diaryText.style.color = prefs.textColor;
  diaryText.style.fontSize = prefs.fontSize;
}

document.getElementById("savePrefs").addEventListener("click", () => {
  const username = sessionStorage.getItem("username");
  const prefs = {
    bgColor: bgColorInput.value,
    textColor: textColorInput.value,
    fontSize: fontSizeInput.value
  };
  localStorage.setItem("prefs_" + username, JSON.stringify(prefs));
  applyPreferences(prefs);
});

document.getElementById("saveEntry").addEventListener("click", () => {
  const username = sessionStorage.getItem("username");
  const today = new Date().toISOString().split("T")[0];
  const text = diaryText.value;
  const userData = JSON.parse(localStorage.getItem(username));
  userData.entries[today] = text;
  localStorage.setItem(username, JSON.stringify(userData));
  alert("Diary saved!");
});