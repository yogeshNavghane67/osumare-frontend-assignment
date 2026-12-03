document.addEventListener("DOMContentLoaded", () => {
  const faqRows = document.querySelectorAll(".faq-row");

  faqRows.forEach((row) => {
    const btn = row.querySelector(".faq-btn");
    const icon = row.querySelector(".chevron");

    btn.addEventListener("click", () => {
      const isOpen = row.classList.contains("active");

      faqRows.forEach((item) => {
        item.classList.remove("active");
        item.querySelector(".faq-btn").setAttribute("aria-expanded", "false");
        item.querySelector(".chevron").innerHTML = "&#9662;";
      });

      if (!isOpen) {
        row.classList.add("active");
        btn.setAttribute("aria-expanded", "true");
        icon.innerHTML = "&#9652;";
      }
    });
  });

  const testimonials = [
    {
      name: "Tabish Khan",
      quote:
        "Osumare's expertise in real estate marketing is unmatched. Their targeted lead campaigns helped us boost site visits and close residential bookings faster.",
      videoImg: "assets/tabish-khan.png",
      avatar: "assets/tabish-avatar.png"
    },
    {
      name: "Rohan Deshmukh",
      quote:
        "Their real estate lead generation campaigns improved our site visits and buyer inquiries within the very first two months.",
      videoImg: "assets/tabish-khan.png",
      avatar: "assets/tabish-avatar.png"
    }
  ];

  let currentSlide = 0;
  const prevBtn = document.getElementById("prevTestimonial");
  const nextBtn = document.getElementById("nextTestimonial");

  function renderTestimonial(index) {
    const item = testimonials[index];
    document.getElementById("clientName").textContent = item.name;
    document.getElementById("clientQuote").textContent = item.quote;
    document.getElementById("clientVideoImg").src = item.videoImg;
    document.getElementById("clientAvatar").src = item.avatar;
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
      renderTestimonial(currentSlide);
    });

    nextBtn.addEventListener("click", () => {
      currentSlide = (currentSlide + 1) % testimonials.length;
      renderTestimonial(currentSlide);
    });
  }

  const leadForm = document.getElementById("leadForm");
  const statusMsg = document.getElementById("formFeedback");

  if (leadForm) {
    leadForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("userName").value.trim();
      const phone = document.getElementById("userPhone").value.trim();
      const email = document.getElementById("userEmail").value.trim();

      if (!name || !phone || !email) {
        statusMsg.style.color = "#d93025";
        statusMsg.textContent = "Please fill in your name, phone number, and email.";
        return;
      }

      statusMsg.style.color = "#0078ff";
      statusMsg.textContent = `Thank you, ${name}! Our team will reach out shortly.`;
      leadForm.reset();
    });
  }
});