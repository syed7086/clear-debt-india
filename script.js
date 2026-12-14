document.addEventListener("DOMContentLoaded", () => {
  // Set footer year automatically
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  initMobileMenu();
  initEligibilityForm();
  initSavingsCalculator();
  initServiceModal();
  initFaqAccordion();
});

/* ================= HELPER: INDIAN CURRENCY FORMAT ================= */
function formatINR(amount) {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

function isValidIndianPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone.trim());
}

/* ================= 1. MOBILE NAVIGATION ================= */
function initMobileMenu() {
  const toggleBtn = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  // Close menu when a link is clicked
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}

/* ================= 2. ELIGIBILITY FORM ================= */
function initEligibilityForm() {
  const form = document.getElementById("eligibilityForm");
  const formWrapper = document.getElementById("eligibilityFormWrapper");
  const successBox = document.getElementById("eligibilitySuccess");
  const successMsg = document.getElementById("successMessage");
  const errorEl = document.getElementById("eligibilityError");
  const resetBtn = document.getElementById("resetEligibilityBtn");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorEl.textContent = "";

    const fullName = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const debtBracket = document.getElementById("debtBracket").value;
    const loanType = document.getElementById("loanType").value;
    const harassment = form.querySelector('input[name="harassment"]:checked').value;

    if (fullName.length < 2) {
      errorEl.textContent = "Please enter your full name.";
      return;
    }

    if (!isValidIndianPhone(phone)) {
      errorEl.textContent = "Please enter a valid 10-digit Indian mobile number.";
      return;
    }

    if (!debtBracket || !loanType) {
      errorEl.textContent = "Please select your total debt range and loan type.";
      return;
    }

    const priorityText =
      harassment === "Yes"
        ? "Our Anti-Harassment desk has marked your case as priority."
        : "Our debt resolution advisor will review your details shortly.";

    successMsg.textContent = `Thank you, ${fullName}. We received your ${loanType} enquiry (${debtBracket}). ${priorityText} We will contact you at +91 ${phone}.`;

    formWrapper.classList.add("hidden");
    successBox.classList.remove("hidden");
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    successBox.classList.add("hidden");
    formWrapper.classList.remove("hidden");
  });
}

/* ================= 3. LIVE SAVINGS CALCULATOR ================= */
function initSavingsCalculator() {
  const debtSlider = document.getElementById("debtSlider");
  const emiSlider = document.getElementById("emiSlider");
  const debtDisplay = document.getElementById("debtValueDisplay");
  const emiDisplay = document.getElementById("emiValueDisplay");
  const savingsOutput = document.getElementById("estimatedSavings");
  const settlementOutput = document.getElementById("estimatedSettlement");
  const timelineOutput = document.getElementById("estimatedTimeline");
  const reliefOutput = document.getElementById("monthlyRelief");
  const overdueBtns = document.querySelectorAll("#overdueButtons .toggle-btn");

  if (!debtSlider || !emiSlider) return;

  let currentStatus = "1-3-months";

  const statusConfig = {
    "not-overdue": {
      savingsRate: 0.30,
      timeline: "9 – 15 Months",
      reliefNote: "Restructuring / Early Plan"
    },
    "1-3-months": {
      savingsRate: 0.40,
      timeline: "6 – 12 Months",
      reliefNote: "Stop Penalty Spirals"
    },
    "3-plus-months": {
      savingsRate: 0.50,
      timeline: "4 – 9 Months",
      reliefNote: "Direct Settlement Negotiation"
    }
  };

  function updateCalculator() {
    const totalDebt = Number(debtSlider.value);
    const monthlyEmi = Number(emiSlider.value);
    const config = statusConfig[currentStatus];

    const estimatedSavings = totalDebt * config.savingsRate;
    const estimatedSettlement = totalDebt - estimatedSavings;

    debtDisplay.textContent = formatINR(totalDebt);
    emiDisplay.textContent = formatINR(monthlyEmi);
    savingsOutput.textContent = formatINR(estimatedSavings);
    settlementOutput.textContent = formatINR(estimatedSettlement);
    timelineOutput.textContent = config.timeline;
    reliefOutput.textContent = config.reliefNote;
  }

  debtSlider.addEventListener("input", updateCalculator);
  emiSlider.addEventListener("input", updateCalculator);

  overdueBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      overdueBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentStatus = btn.dataset.status;
      updateCalculator();
    });
  });

  // Initial render
  updateCalculator();
}

/* ================= 4. SERVICE ENQUIRY MODAL ================= */
function initServiceModal() {
  const modal = document.getElementById("serviceModal");
  const openBtns = document.querySelectorAll(".open-modal-btn");
  const closeBtn = document.getElementById("closeModalBtn");
  const doneBtn = document.getElementById("modalDoneBtn");
  const modalForm = document.getElementById("modalForm");
  const modalFormWrapper = document.getElementById("modalFormWrapper");
  const modalSuccess = document.getElementById("modalSuccess");
  const modalSuccessText = document.getElementById("modalSuccessText");
  const modalServiceInput = document.getElementById("modalService");
  const modalError = document.getElementById("modalError");

  if (!modal) return;

  function openModal(serviceName) {
    modalForm.reset();
    modalError.textContent = "";
    modalServiceInput.value = serviceName;
    modalFormWrapper.classList.remove("hidden");
    modalSuccess.classList.add("hidden");
    modal.classList.remove("hidden");
  }

  function closeModal() {
    modal.classList.add("hidden");
  }

  openBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.service || "General Debt Consultation");
    });
  });

  closeBtn.addEventListener("click", closeModal);
  doneBtn.addEventListener("click", closeModal);

  // Close on backdrop click
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  modalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    modalError.textContent = "";

    const name = document.getElementById("modalName").value.trim();
    const phone = document.getElementById("modalPhone").value.trim();
    const service = modalServiceInput.value;

    if (name.length < 2) {
      modalError.textContent = "Please enter your name.";
      return;
    }

    if (!isValidIndianPhone(phone)) {
      modalError.textContent = "Please enter a valid 10-digit Indian mobile number.";
      return;
    }

    modalSuccessText.textContent = `Thanks ${name}! Our advisor for "${service}" will call you on +91 ${phone} shortly.`;
    modalFormWrapper.classList.add("hidden");
    modalSuccess.classList.remove("hidden");
  });
}

/* ================= 5. FAQ ACCORDION ================= */
function initFaqAccordion() {
  const items = document.querySelectorAll("#faqAccordion .accordion-item");

  items.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    const icon = item.querySelector(".accordion-icon");

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      // Close all items first for clean single-open behavior
      items.forEach((otherItem) => {
        otherItem.classList.remove("open");
        otherItem.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
        otherItem.querySelector(".accordion-icon").textContent = "+";
      });

      if (!isOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
        icon.textContent = "−";
      }
    });
  });
}