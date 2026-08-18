/*
  UED100 Assessment 3 - Revised NetBank UI Prototype
  JavaScript powers navigation, filtering, validation, modal feedback,
  accordions and the demonstration session timer.
*/

"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const navLinks = [...document.querySelectorAll(".nav-link")];
const mobileSignout = document.querySelector(".mobile-signout");
const toastRegion = document.getElementById("toast-region");

/** Display a short accessible feedback message. */
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toastRegion.append(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 3600);
}

// Responsive navigation menu.
function closeMenu() {
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.querySelector(".sr-only").textContent = "Open navigation menu";
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
  menuToggle.querySelector(".sr-only").textContent = isOpen
    ? "Open navigation menu"
    : "Close navigation menu";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    closeMenu();
  });
});

mobileSignout.addEventListener("click", closeMenu);

// Close the mobile navigation when focus or clicks move outside it.
document.addEventListener("click", (event) => {
  if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) {
    closeMenu();
  }
});

// Balance visibility control.
const balanceToggle = document.getElementById("balance-toggle");
const balanceValue = document.querySelector(".balance-value");

balanceToggle.addEventListener("click", () => {
  const isHidden = balanceToggle.getAttribute("aria-pressed") === "true";
  balanceToggle.setAttribute("aria-pressed", String(!isHidden));
  balanceValue.textContent = isHidden ? balanceValue.dataset.balanceValue : "••••••••";
  balanceValue.classList.toggle("is-hidden", !isHidden);
  balanceToggle.querySelector(".toggle-label").textContent = isHidden ? "Hide balance" : "Show balance";
});

// Transaction search and direction filters.
const filterButtons = [...document.querySelectorAll(".filter-button")];
const transactionSearch = document.getElementById("transaction-search");
const transactionRows = [...document.querySelectorAll("#transaction-body tr")];
const transactionCount = document.getElementById("transaction-count");
const noTransactions = document.getElementById("no-transactions");
let activeFilter = "all";

function updateTransactions() {
  const query = transactionSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  transactionRows.forEach((row) => {
    const matchesFilter = activeFilter === "all" || row.dataset.direction === activeFilter;
    const matchesSearch = !query || row.dataset.search.includes(query) || row.textContent.toLowerCase().includes(query);
    const visible = matchesFilter && matchesSearch;
    row.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  transactionCount.textContent = `Showing ${visibleCount} transaction${visibleCount === 1 ? "" : "s"}`;
  noTransactions.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    updateTransactions();
  });
});

transactionSearch.addEventListener("input", updateTransactions);

// Shared validation helpers.
function setFieldError(field, message) {
  const errorElement = document.getElementById(`${field.id}-error`);
  field.setAttribute("aria-invalid", message ? "true" : "false");
  if (errorElement) errorElement.textContent = message;
}

function clearFormErrors(form) {
  form.querySelectorAll("[aria-invalid='true']").forEach((field) => field.setAttribute("aria-invalid", "false"));
  form.querySelectorAll(".field-error").forEach((error) => {
    error.textContent = "";
  });
}

// Transfer form and confirmation modal.
const transferForm = document.getElementById("transfer-form");
const description = document.getElementById("description");
const descriptionCount = document.getElementById("description-count");
const modalBackdrop = document.getElementById("transfer-modal");
const modalClose = modalBackdrop.querySelector(".modal-close");
const finishTransfer = document.getElementById("finish-transfer");
let previouslyFocusedElement = null;

function openModal() {
  previouslyFocusedElement = document.activeElement;
  modalBackdrop.hidden = false;
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeModal() {
  modalBackdrop.hidden = true;
  document.body.classList.remove("modal-open");
  if (previouslyFocusedElement) previouslyFocusedElement.focus();
}

function trapModalFocus(event) {
  if (event.key !== "Tab" || modalBackdrop.hidden) return;

  const focusableElements = [...modalBackdrop.querySelectorAll(
    "button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
  )].filter((element) => !element.hidden);

  if (!focusableElements.length) return;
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

description.addEventListener("input", () => {
  descriptionCount.textContent = String(description.value.length);
});

transferForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormErrors(transferForm);

  const fromAccount = document.getElementById("from-account");
  const recipient = document.getElementById("recipient");
  const amount = document.getElementById("amount");
  const confirmation = document.getElementById("confirm-demo");
  let valid = true;

  if (!fromAccount.value) {
    setFieldError(fromAccount, "Select the account the transfer will come from.");
    valid = false;
  }

  if (!recipient.value) {
    setFieldError(recipient, "Choose a recipient.");
    valid = false;
  }

  const amountValue = Number(amount.value);
  if (!amount.value || Number.isNaN(amountValue) || amountValue < 0.01 || amountValue > 10000) {
    setFieldError(amount, "Enter an amount between $0.01 and $10,000.");
    valid = false;
  }

  if (!confirmation.checked) {
    setFieldError(confirmation, "Confirm that you understand this is a demonstration.");
    valid = false;
  }

  if (!valid) {
    transferForm.querySelector("[aria-invalid='true'], input:invalid, select:invalid")?.focus();
    return;
  }

  document.getElementById("confirm-from").textContent = fromAccount.value;
  document.getElementById("confirm-recipient").textContent = recipient.value;
  document.getElementById("confirm-amount").textContent = new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(amountValue);
  document.getElementById("confirm-description").textContent = description.value.trim() || "No description";
  openModal();
});

modalClose.addEventListener("click", closeModal);

finishTransfer.addEventListener("click", () => {
  closeModal();
  transferForm.reset();
  descriptionCount.textContent = "0";
  showToast("Transfer demonstration completed. No payment was sent.");
});

modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modalBackdrop.hidden) {
    closeModal();
    return;
  }

  if (event.key === "Escape" && navigation.classList.contains("is-open")) closeMenu();
  trapModalFocus(event);
});

// Contact form validation and accessible status feedback.
const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFormErrors(contactForm);
  contactStatus.textContent = "";

  const name = document.getElementById("contact-name");
  const email = document.getElementById("contact-email");
  const topic = document.getElementById("contact-topic");
  const message = document.getElementById("contact-message");
  let valid = true;

  if (name.value.trim().length < 2) {
    setFieldError(name, "Enter your name using at least two characters.");
    valid = false;
  }

  if (!email.validity.valid) {
    setFieldError(email, "Enter a valid email address.");
    valid = false;
  }

  if (!topic.value) {
    setFieldError(topic, "Choose a support topic.");
    valid = false;
  }

  if (message.value.trim().length < 10) {
    setFieldError(message, "Enter a message using at least 10 characters.");
    valid = false;
  }

  if (!valid) {
    contactForm.querySelector("[aria-invalid='true']")?.focus();
    return;
  }

  contactStatus.textContent = "Demonstration message accepted. Nothing was transmitted or stored.";
  contactForm.reset();
});

// FAQ accordion: one panel can be open at a time.
const accordionTriggers = [...document.querySelectorAll(".accordion-trigger")];

accordionTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    const willOpen = trigger.getAttribute("aria-expanded") !== "true";

    accordionTriggers.forEach((item) => {
      item.setAttribute("aria-expanded", "false");
      document.getElementById(item.getAttribute("aria-controls")).hidden = true;
    });

    trigger.setAttribute("aria-expanded", String(willOpen));
    panel.hidden = !willOpen;
  });
});

// Ten-minute demonstration session timer.
const timerOutput = document.getElementById("session-timer");
const extendSession = document.getElementById("extend-session");
let sessionSeconds = 10 * 60;
let sessionExpired = false;

function renderTimer() {
  const minutes = Math.floor(sessionSeconds / 60);
  const seconds = sessionSeconds % 60;
  timerOutput.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

window.setInterval(() => {
  if (sessionSeconds > 0) {
    sessionSeconds -= 1;
    renderTimer();
  } else if (!sessionExpired) {
    sessionExpired = true;
    showToast("Prototype session expired. A real application would now require authentication.");
  }
}, 1000);

extendSession.addEventListener("click", () => {
  sessionSeconds = 10 * 60;
  sessionExpired = false;
  renderTimer();
  showToast("Prototype session extended to 10 minutes.");
});

// Demonstration-only buttons that do not have full workflows.
document.querySelectorAll("[data-demo-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.demoAction;
    const messages = {
      signout: "Sign-out is simulated in this educational prototype.",
      pay: "Use the Transfer section to test the payment form.",
      statement: "Statement download is outside this prototype's scope.",
      account: "Account management is represented as a future feature.",
      "account-details": "Detailed account pages are outside this prototype's scope.",
    };
    showToast(messages[action] || "Demonstration action selected.");
  });
});
