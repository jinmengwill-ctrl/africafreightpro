const WA_NUMBER = "8615088708967";
function openWhatsApp(message) {
  const text = encodeURIComponent(message || "Hi Africa Freight Pro, I need a China to Africa shipping quote.");
  window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank");
}
document.querySelectorAll("[data-wa]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp(button.getAttribute("data-wa"));
  });
});
document.querySelectorAll("form[data-quote-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const message = [
      "Hi Africa Freight Pro, I need a shipping quote.",
      "Name: " + (data.get("name") || ""),
      "Contact: " + (data.get("contact") || ""),
      "Origin in China: " + (data.get("origin") || ""),
      "Destination: " + (data.get("destination") || ""),
      "Cargo: " + (data.get("cargo") || ""),
      "Weight/CBM: " + (data.get("volume") || ""),
      "Service: " + (data.get("service") || "")
    ].join("\n");
    openWhatsApp(message);
    form.reset();
  });
});
