
// ILM & IMAN Mini App
alert("ILM & IMAN JavaScript is working!");
function openSection(section) {
  const messages = {
    courses: "Islamic Courses",
    quran: "Qur'an & Hadith",
    history: "Islamic History",
    quiz: "Islamic Quizzes",
    progress: "My Learning Progress",
    profile: "My Profile"
  };

  const name = messages[section];

  if (name) {
    alert(name + " section is coming soon, Insha'Allah!");
  }
}

// Welcome message
console.log("Welcome to ILM & IMAN!");

// Telegram Mini App connection
if (window.Telegram && window.Telegram.WebApp) {
  const app = window.Telegram.WebApp;

  app.ready();
  app.expand();

  console.log("Telegram Mini App connected!");
}
const form = document.getElementById("registerForm");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value;
    const level = document.getElementById("level").value;
    const course = document.getElementById("course").value;

    const message = document.getElementById("registerMessage");

    message.textContent =
      "Thank you, " + name +
      "! Your registration details are ready. Insha'Allah!";

    console.log({
      name: name,
      level: level,
      course: course
    });

    form.reset();
  });
}
