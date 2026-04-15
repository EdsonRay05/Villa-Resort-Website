document.querySelectorAll(".ai-chat-widget").forEach((widget) => {
  const toggle = widget.querySelector("[data-chat-toggle]");
  const box = widget.querySelector("[data-chat-box]");
  const close = widget.querySelector("[data-chat-close]");
  const body = widget.querySelector("[data-chat-body]");
  const form = widget.querySelector("[data-chat-form]");
  const input = widget.querySelector("[data-chat-input]");
  const suggestionButtons = widget.querySelectorAll(".suggestion-btn");

  const replies = {
    rates: "Our sample room rates start at ₱2,800 for Standard Room, ₱3,200 for Couple Room, and ₱3,500 for Family Room.",
    amenities: "We offer private pool access, Wi-Fi, parking, event-ready spaces, and guest support.",
    booking: "You can reserve by choosing your villa, selecting your stay details, and completing the booking form on the Reserve Now page.",
    location: "Serenity Pool currently shows a Quezon City map placeholder. Replace it with your exact resort map embed for final deployment.",
    contact: "You can reach the resort through the contact page, phone number, email, or WhatsApp button.",
    capacity: "Guest capacity depends on the selected villa. The booking page shows sample capacity details for each room option.",
    villa: "If you are booking for a group or event, the larger villa options are usually the better fit.",
    default: "I can help with room rates, amenities, booking steps, contact details, villa options, and location questions."
  };

  function addMessage(text, type = "bot") {
    const div = document.createElement("div");
    div.className = `ai-message ${type}`;
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  function getReply(message) {
    const text = message.toLowerCase();

    if (text.includes("rate") || text.includes("price")) return replies.rates;
    if (text.includes("amenities") || text.includes("pool") || text.includes("wifi") || text.includes("parking")) return replies.amenities;
    if (text.includes("book") || text.includes("reserve") || text.includes("reservation")) return replies.booking;
    if (text.includes("location") || text.includes("map") || text.includes("where")) return replies.location;
    if (text.includes("contact") || text.includes("phone") || text.includes("email") || text.includes("number")) return replies.contact;
    if (text.includes("capacity") || text.includes("guest")) return replies.capacity;
    if (text.includes("villa") || text.includes("room")) return replies.villa;

    return replies.default;
  }

  toggle.addEventListener("click", () => {
    box.classList.toggle("active");
  });

  close.addEventListener("click", () => {
    box.classList.remove("active");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    setTimeout(() => addMessage(getReply(text), "bot"), 400);
    input.value = "";
  });

  suggestionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const text = button.textContent.trim();
      addMessage(text, "user");
      setTimeout(() => addMessage(getReply(text), "bot"), 300);
    });
  });
});