export function setupCounter(buttonElement, displayElement) {
  let currentCount = 0;

  const updateDisplay = () => {
    displayElement.textContent = String(currentCount);
  };

  buttonElement.addEventListener("click", () => {
    currentCount += 1;
    updateDisplay();
  });

  updateDisplay();
  return () => currentCount;
}

// Automatically attach when loaded in a real browser page
if (typeof document !== "undefined") {
  const incrementBtn = document.getElementById("incrementBtn");
  const countDisplay = document.getElementById("countDisplay");

  if (incrementBtn && countDisplay) {
    setupCounter(incrementBtn, countDisplay);
  }
}