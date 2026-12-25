
// ILM & IMAN Mini App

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
