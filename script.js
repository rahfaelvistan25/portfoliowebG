(() => {
  const projectItems = document.querySelectorAll(".project-item");
  const navTargetLinks = document.querySelectorAll("[data-target]");
  const contactTriggers = document.querySelectorAll("[data-open-contact]");
  const contactModal = document.getElementById("contact-modal");
  const modalClose = document.getElementById("modal-close");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  // 1. Project accordion switching
  projectItems.forEach((item) => {
    const trigger = item.querySelector(".project-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      projectItems.forEach((other) => {
        const isTarget = other === item;
        other.classList.toggle("is-open", isTarget);
        const btn = other.querySelector(".project-trigger");
        if (btn) btn.setAttribute("aria-expanded", String(isTarget));
      });
    });
  });

  // 2. Smooth highlight when clicking PROJECTS or ABOUT in header
  navTargetLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("data-target");
      const targetCard = targetId ? document.getElementById(targetId) : null;
      if (!targetCard) return;

      event.preventDefault();
      targetCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      targetCard.classList.add("is-highlighted");
      window.setTimeout(() => targetCard.classList.remove("is-highlighted"), 900);
    });
  });

  // 3. Contact modal open / close
  const openModal = () => {
    if (!contactModal) return;
    contactModal.hidden = false;
    const firstInput = contactModal.querySelector("input");
    if (firstInput) firstInput.focus();
  };

  const closeModal = () => {
    if (!contactModal) return;
    contactModal.hidden = true;
  };

  contactTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openModal();
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (contactModal) {
    contactModal.addEventListener("click", (event) => {
      if (event.target === contactModal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !contactModal.hidden) {
        closeModal();
      }
    });
  }

  // 4. Contact form validation
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formStatus.classList.remove("is-error", "is-success");

      if (!name || !email || !message) {
        formStatus.textContent = "Please complete all fields.";
        formStatus.classList.add("is-error");
        return;
      }

      if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.classList.add("is-error");
        return;
      }

      formStatus.textContent = `Thanks, ${name}! Your message is ready to send.`;
      formStatus.classList.add("is-success");
      contactForm.reset();
    });
  }
})();
