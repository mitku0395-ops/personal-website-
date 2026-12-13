const navLinks = document.getElementById("nav-links");

// ========== HIGHLIGHT CURRENT SECTION IN MENU ==========
const sections = document.querySelectorAll("main section[id]");

function highlightMenu() {
  let current = "home";
  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", highlightMenu);
highlightMenu();

// ========== SHOW ELEMENTS WHEN SCROLLING ==========
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
} else {
  // Old browsers: just show everything
  revealItems.forEach(function (item) {
    item.classList.add("visible");
  });
}

// ========== CONTACT FORM VALIDATION ==========
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formStatus = document.getElementById("form-status");

function showError(input, message) {
  document.getElementById(input.id + "-error").textContent = message;
  input.classList.add("invalid");
}

function clearError(input) {
  document.getElementById(input.id + "-error").textContent = "";
  input.classList.remove("invalid");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  formStatus.textContent = "";

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  let valid = true;

  clearError(nameInput);
  clearError(emailInput);
  clearError(messageInput);

  if (name.length < 2) {
    showError(nameInput, "Please enter your name.");
    valid = false;
  }

  if (email === "") {
    showError(emailInput, "Please enter your email.");
    valid = false;
  } else if (!isValidEmail(email)) {
    showError(emailInput, "Please enter a valid email address.");
    valid = false;
  }

  if (message.length < 10) {
    showError(messageInput, "Your message should be at least 10 characters.");
    valid = false;
  }

  if (!valid) {
    return;
  }

  // This site has no server, so the form opens the visitor's email app
  // with the message already filled in.
  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = "mailto:Mitkuzerefaw@gmail.com?subject=" + subject + "&body=" + body;

  formStatus.textContent = "Opening your email app to send the message...";
  form.reset();
});

// ========== FOOTER YEAR ==========
document.getElementById("year").textContent = new Date().getFullYear();
