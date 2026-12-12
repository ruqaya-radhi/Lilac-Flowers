const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}
const contactForm = document.querySelector("#contactForm");
const feedback = document.querySelector("#formFeedback");
if (contactForm && feedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#fullName").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();
    if (!name || !email || !subject || !message) {
      feedback.textContent = "يرجى ملء جميع الحقول قبل المتابعة.";
      feedback.classList.remove("success");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      feedback.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
      feedback.classList.remove("success");
      return;
    }
    const whatsappText = `مرحباً، أنا ${name}. الموضوع: ${subject}. التفاصيل: ${message}. البريد: ${email}`;
    const encodedText = encodeURIComponent(whatsappText);
    const whatsappUrl = `https://wa.me/9647801200140?text=${encodedText}`;
    feedback.textContent = "تم التحقق من البيانات. سيتم فتح واتساب لإكمال الرسالة.";
    feedback.classList.add("success");
    window.open(whatsappUrl, "_blank", "noopener");
  });
}
