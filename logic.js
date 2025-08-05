const diaryText = document.getElementById("diaryEntry");
const bgColorInput = document.getElementById("bgColor");
const textColorInput = document.getElementById("textColor");
const fontSizeInput = document.getElementById("fontSize");

// Load saved preferences on page load
window.addEventListener("DOMContentLoaded", () => {
  const prefs = JSON.parse(localStorage.getItem("diaryPrefs")) || {
    bgColor: "#000000",
    textColor: "#ffffff",
    fontSize: "16px"
  };

  applyPreferences(prefs);

  // Set input values to reflect current prefs
  bgColorInput.value = prefs.bgColor;
  textColorInput.value = prefs.textColor;
  fontSizeInput.value = prefs.fontSize;
});

// Save Preferences
document.getElementById("savePrefs").addEventListener("click", () => {
  const prefs = {
    bgColor: bgColorInput.value,
    textColor: textColorInput.value,
    fontSize: fontSizeInput.value
  };

  localStorage.setItem("diaryPrefs", JSON.stringify(prefs));
  applyPreferences(prefs);
});

// Apply the styling preferences
function applyPreferences(prefs) {
  diaryText.style.backgroundColor = prefs.bgColor;
  diaryText.style.color = prefs.textColor;
  diaryText.style.fontSize = prefs.fontSize;
}
