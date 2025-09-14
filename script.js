document.addEventListener("DOMContentLoaded", () => {
  const page = document.querySelector(".page-transition");
  if (page) {
    // Fade in when page loads
    setTimeout(() => {
      page.classList.add("active");
    }, 100);

    // Fade out before leaving page
    document.querySelectorAll("a").forEach(link => {
      const url = link.getAttribute("href");
      if (url && !url.startsWith("#") && !url.startsWith("mailto:")) {
        link.addEventListener("click", (e) => {
          if (link.hostname === window.location.hostname) {
            e.preventDefault();
            page.classList.remove("active");
            setTimeout(() => {
              window.location.href = url;
            }, 600); // matches CSS transition time
          }
        });
      }
    });
  }

  // Contact form submit alert
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Message sent successfully!");
      form.reset();
    });
  }
});
