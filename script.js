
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

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("registerForm");

  if (!form) {
    console.error("Registration form not found!");
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const level = document.getElementById("level").value;
    const course = document.getElementById("course").value;
    const message = document.getElementById("registerMessage");

    if (!name || !level || !course) {
      message.textContent = "Please complete all fields.";
      return;
    }

    message.textContent =
      "Registration successful! Welcome to ILM & IMAN, " +
      name + ". Insha'Allah!";

    form.reset();
  });

});
