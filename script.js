const bookingState = {
  duration: 45,
  basePrice: 55,
  count: 1,
  discount: 0,
  slot: "Tue, 17:00"
};

const durationButtons = document.querySelectorAll("#durationGroup .choice-btn");
const planButtons = document.querySelectorAll("#planGroup .choice-btn");
const slotButtons = document.querySelectorAll("#slotsGroup .slot-btn");
const summaryText = document.getElementById("summaryText");
const savingsText = document.getElementById("savingsText");
const totalPrice = document.getElementById("totalPrice");
const confirmBtn = document.getElementById("confirmBtn");
const resultBox = document.getElementById("resultBox");

function recalculate() {
  const subtotal = bookingState.basePrice * bookingState.count;
  const saved = Math.round(subtotal * bookingState.discount);
  const total = subtotal - saved;

  const lessonWord = bookingState.count > 1 ? "lessons" : "lesson";
  summaryText.textContent = `${bookingState.count} × ${bookingState.duration} min ${lessonWord}`;

  if (saved > 0) {
    const perLesson = Math.round(total / bookingState.count);
    savingsText.textContent = `Save $${saved} ($${perLesson} per lesson)`;
  } else {
    savingsText.textContent = "Standard single-lesson rate";
  }

  totalPrice.textContent = `$${total}`;
  resultBox.classList.remove("visible");
}

function bindGroup(buttons, onSelect) {
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      onSelect(button);
    });
  });
}

bindGroup(durationButtons, (btn) => {
  bookingState.duration = Number(btn.dataset.duration);
  bookingState.basePrice = Number(btn.dataset.base);
  recalculate();
});

bindGroup(planButtons, (btn) => {
  bookingState.count = Number(btn.dataset.count);
  bookingState.discount = Number(btn.dataset.discount);
  recalculate();
});

bindGroup(slotButtons, (btn) => {
  bookingState.slot = btn.dataset.slot;
  resultBox.classList.remove("visible");
});

confirmBtn.addEventListener("click", () => {
  resultBox.innerHTML = `
    <strong>Selected:</strong> ${bookingState.slot} — ${bookingState.count} × ${bookingState.duration} min (${totalPrice.textContent}).
    You can share this choice in the chat widget below.
  `;
  resultBox.classList.add("visible");
});

recalculate();