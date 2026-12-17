// Atur tanggal acara di sini: format YYYY-MM-DDTHH:MM:SS
const weddingDate = new Date("2026-12-20T08:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = weddingDate - now;
  const ids = ["days", "hours", "minutes", "seconds"];

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML =
      '<p class="text-muted mb-0">Hari bahagia telah tiba. Terima kasih atas doa Anda.</p>';
    return;
  }

  const values = [
    Math.floor(distance / (1000 * 60 * 60 * 24)),
    Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    Math.floor((distance % (1000 * 60)) / 1000)
  ];

  ids.forEach((id, index) => {
    document.getElementById(id).textContent = String(values[index]).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Demo RSVP: belum terhubung ke database atau WhatsApp.
document.getElementById("rsvpForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const status = document.getElementById("guestStatus").value;
  const message = document.getElementById("guestMessage").value.trim();
  const output = document.getElementById("formMessage");

  output.textContent = `Terima kasih, ${name}. Konfirmasi Anda: ${status}.${message ? " Doa: " + message : ""}`;
  output.classList.add("text-success");
  this.reset();
});

// Salin nomor rekening ke clipboard.
document.getElementById("copyAccount").addEventListener("click", async function () {
  const number = document.getElementById("accountNumber").textContent.trim();
  const feedback = document.getElementById("copyFeedback");
  try {
    await navigator.clipboard.writeText(number);
    feedback.textContent = "Nomor rekening berhasil disalin.";
  } catch (error) {
    feedback.textContent = "Silakan salin nomor rekening secara manual: " + number;
  }
});
