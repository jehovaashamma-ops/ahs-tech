document.getElementById("year").textContent = new Date().getFullYear();
const number = (window.AHS_CONFIG && window.AHS_CONFIG.whatsapp || "").replace(/\D/g, "");
const link = document.getElementById("whatsapp-link");
const note = document.getElementById("contact-note");
if (number.length >= 10) {
  const message = encodeURIComponent("Hola, AHS TECH. Me gustaría solicitar información sobre un servicio técnico.");
  link.href = `https://wa.me/${number}?text=${message}`;
  note.textContent = "Atención por WhatsApp. Cuéntanos qué equipo tienes y qué problema presenta.";
} else {
  link.href = "javascript:void(0)";
  link.addEventListener("click", function (event) {
    event.preventDefault();
    alert("El número de WhatsApp aún no está configurado. Contacta al administrador de la página.");
  });
}
