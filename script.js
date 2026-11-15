const toggle = document.getElementById("toggleSwitch");
const status = document.getElementById("status");
const resetButton = document.getElementById("resetButton");

function updateStatus() {
  status.textContent = toggle.checked ? "ON" : "OFF";
}
toggle.addEventListener("change", updateStatus);
resetButton.addEventListener("click", () => {
  toggle.checked = false;
  updateStatus();
});
updateStatus();
