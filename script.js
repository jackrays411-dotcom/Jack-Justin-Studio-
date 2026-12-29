/* Jack Justin Studio — site configuration */
const JJS_CONFIG = {
  // Replace with your WhatsApp number in international format, digits only.
  // Kenya example: 2547XXXXXXXX (do not include + or spaces).
  whatsappNumber: "2547XXXXXXXX",
  // Replace with your Meta Pixel ID. Leave blank until you have one.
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