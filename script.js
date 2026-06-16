// Store the main elements once so the rest of the script stays easy to read.
const body = document.body;
const contrastToggle = document.querySelector("#contrastToggle");
const textToggle = document.querySelector("#textToggle");
const modal = document.querySelector("#modal");
const modalTitle = document.querySelector("#modalTitle");
const modalDescription = document.querySelector("#modalDescription");
const closeModalButton = document.querySelector("#closeModal");
const hotspots = document.querySelectorAll(".hotspot");
const focusableModalElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

let lastFocusedHotspot = null;

// Toggle buttons update both the visual class and aria-pressed state.
// aria-pressed tells assistive technology whether the mode is on or off.
function togglePreference(button, className) {
  const isActive = body.classList.toggle(className);
  button.setAttribute("aria-pressed", String(isActive));
}

contrastToggle.addEventListener("click", () => {
  togglePreference(contrastToggle, "high-contrast");
});

textToggle.addEventListener("click", () => {
  togglePreference(textToggle, "large-text");
});

function openModal(hotspot) {
  // The title and description come from data attributes in the HTML button.
  lastFocusedHotspot = hotspot;
  modalTitle.textContent = hotspot.dataset.title;
  modalDescription.textContent = hotspot.dataset.description;
  modal.hidden = false;

  // Move focus into the dialog so keyboard users know that it opened.
  closeModalButton.focus();
}

function closeModal() {
  modal.hidden = true;

  // Return focus to the hotspot that opened the card for smoother keyboard use.
  if (lastFocusedHotspot) {
    lastFocusedHotspot.focus();
  }
}

hotspots.forEach((hotspot) => {
  // Buttons already support mouse, Enter, and Space, so click is enough here.
  hotspot.addEventListener("click", () => {
    openModal(hotspot);
  });
});

closeModalButton.addEventListener("click", closeModal);

// Clicking the dark backdrop closes the modal, while clicks inside the card stay open.
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

// Escape is a common keyboard shortcut for closing dialogs.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }

  // Keep Tab focus inside the modal while it is open.
  if (event.key === "Tab" && !modal.hidden) {
    const focusableElements = modal.querySelectorAll(focusableModalElements);
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});