document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            alert("✅ Pesan berhasil dikirim! Terima kasih telah menghubungi saya 😊");

            contactForm.reset();
        });
    }
});
function showPage(pageId) {
  document.querySelectorAll('main section').forEach(sec => {
    sec.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
}