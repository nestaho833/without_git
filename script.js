(() => {
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 12);

    const fromTop = window.scrollY + 120;
    sectionLinks.forEach((link) => {
      const id = link.getAttribute("href");
      const section = document.querySelector(id);
      if (!section) return;
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      link.classList.toggle("active", fromTop >= top && fromTop < bottom);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  menuToggle?.addEventListener("click", () => {
    menuToggle.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    formNote.hidden = false;
    form.reset();
    setTimeout(() => {
      formNote.hidden = true;
    }, 4000);
  });
})();
