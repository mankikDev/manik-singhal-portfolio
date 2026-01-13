/* Typing Effect */
const text = "Frontend Developer | MCA Student | JavaScript Enthusiast";
let i = 0;

function typeText() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeText, 70);
  }
}
typeText();

/* Scroll Reveal */
const elements = document.querySelectorAll(".hidden");

window.addEventListener("scroll", () => {
  elements.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 150) {
      el.classList.add("show");
    }
  });
});

/* Fake Reviews */
const reviews = [
  { text: "Manik delivers clean, modern UI with great animations.", name: "Rahul Sharma" },
  { text: "Very professional and detail-oriented developer.", name: "Anita Verma" },
  { text: "Strong frontend and JavaScript skills.", name: "Amit Singh" }
];

let r = 0;
function loadReview() {
  document.getElementById("review-text").innerText = reviews[r].text;
  document.getElementById("review-name").innerText = reviews[r].name;
  r = (r + 1) % reviews.length;
}
setInterval(loadReview, 3000);
loadReview();

/* Skill Bar Animation */
const skillSection = document.getElementById("skills");
const bars = document.querySelectorAll(".progress-bar");
let skillsAnimated = false;

window.addEventListener("scroll", () => {
  const sectionTop = skillSection.getBoundingClientRect().top;

  if (sectionTop < window.innerHeight - 150 && !skillsAnimated) {
    bars.forEach(bar => {
      const value = bar.getAttribute("data-progress");
      bar.style.width = value + "%";
    });
    skillsAnimated = true;
  }
});

/* EMAIL CLICK */
function openEmail(el) {
  el.classList.add("active");

  setTimeout(() => {
    el.classList.remove("active");
    window.location.href = "mailto:maniksinghal809@gmail.com";
  }, 150);
}

/* PHONE CLICK */
function openPhone(el) {
  el.classList.add("active");

  setTimeout(() => {
    el.classList.remove("active");
    window.location.href = "tel:+919897976252";
  }, 150);
}
