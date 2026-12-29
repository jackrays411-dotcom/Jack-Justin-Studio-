/* Jack Justin Studio — site configuration */
const JJS_CONFIG = {
  // REQUIRED BEFORE LAUNCH: add your WhatsApp number in international format, digits only.
  // Kenya example: 2547XXXXXXXX (do not include + or spaces).
  whatsappNumber: "254702379589",
  // Optional: add your Meta Pixel ID. Leave as-is until you have a real ID.
  metaPixelId: "YOUR_PIXEL_ID"
};

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  menuButton?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  }));

  const validWhatsApp = /^\d{10,15}$/.test(JJS_CONFIG.whatsappNumber) &&
    !JJS_CONFIG.whatsappNumber.includes("X");
  const directLink = document.getElementById("direct-whatsapp");
  const message = "Hi Jack, I'd like to discuss how Jack Justin Studio could help my business.";
  if (validWhatsApp) {
    directLink.href = `https://wa.me/${JJS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  } else {
    directLink.href = "#contact";
    directLink.addEventListener("click", event => {
      event.preventDefault();
      document.getElementById("form-status").textContent = "Add your WhatsApp number in script.js to activate this link.";
      document.getElementById("inquiry-form").scrollIntoView({behavior:"smooth"});
    });
  }

  document.getElementById("inquiry-form")?.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!validWhatsApp) {
      document.getElementById("form-status").textContent = "Before inquiries can be sent, add your WhatsApp number in script.js.";
      return;
    }
    const data = new FormData(form);
    const lines = [
      "Hi Jack, I'd like to explore a partnership with Jack Justin Studio.",
      "",
      `Name: ${data.get("name")}`,
      `Business: ${data.get("business")}`,
      `Area of interest: ${data.get("challenge")}`,
      `Challenge: ${data.get("message") || "Not specified"}`
    ];
    const url = `https://wa.me/${JJS_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    document.getElementById("form-status").textContent = "Your WhatsApp message is ready. Review it and press send in WhatsApp.";
    if (typeof window.fbq === "function") window.fbq("track", "Lead");
  });


  // Clearly labelled scripted concept demo; no external AI service is connected.
  const demoConversation = document.getElementById("demo-conversation");
  const demoAnswers = {
    "What services do you offer?": "This sample salon offers braiding, dreadlocks, manicures and facials. In a real deployment, answers would be based on the business's approved service list and current prices.",
    "How do I make a booking inquiry?": "I can guide you to share the service you are interested in, your preferred day and a contact number. A staff member would then confirm availability. This demo does not create a real booking.",
    "Can I speak to a person?": "Of course. A real assistant should make it easy to reach the business team whenever a customer needs personal help."
  };
  document.querySelectorAll(".demo-prompt").forEach(button => {
    button.addEventListener("click", () => {
      if (!demoConversation) return;
      const question = button.dataset.question;
      const answer = demoAnswers[question];
      const userBubble = document.createElement("div");
      userBubble.className = "chat-bubble customer";
      const userLabel = document.createElement("small");
      userLabel.textContent = "VISITOR";
      const userText = document.createElement("span");
      userText.textContent = question;
      userBubble.append(userLabel, userText);
      const assistantBubble = document.createElement("div");
      assistantBubble.className = "chat-bubble assistant";
      const assistantLabel = document.createElement("small");
      assistantLabel.textContent = "SAMPLE ASSISTANT";
      const assistantText = document.createElement("span");
      assistantText.textContent = answer;
      assistantBubble.append(assistantLabel, assistantText);
      demoConversation.append(userBubble, assistantBubble);
      demoConversation.scrollTop = demoConversation.scrollHeight;
      document.querySelectorAll(".demo-prompt").forEach(item => item.disabled = true);
      window.setTimeout(() => document.querySelectorAll(".demo-prompt").forEach(item => item.disabled = false), 250);
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Meta Pixel initialization is intentionally gated by a real ID.
  if (JJS_CONFIG.metaPixelId && JJS_CONFIG.metaPixelId !== "YOUR_PIXEL_ID") {
    window.fbq("init", JJS_CONFIG.metaPixelId);
    window.fbq("track", "PageView");
  }

  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12});
    items.forEach(item => observer.observe(item));
  } else {
    items.forEach(item => item.classList.add("visible"));
  }
});