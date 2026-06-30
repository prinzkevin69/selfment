const questions = [
  {
    title: "Wie gut gelingt es dir, nach Feierabend gedanklich wirklich von der Arbeit wegzukommen?",
    answers: [
      ["Fast gar nicht – die Themen laufen im Kopf weiter.", 0],
      ["Nur, wenn nichts Dringendes offen ist.", 1],
      ["Meistens, aber in intensiven Phasen wird es schwierig.", 2],
      ["In der Regel gut – ich kann bewusst abschalten.", 3]
    ]
  },
  {
    title: "Ein ungeplantes Problem landet mitten in einem vollen Arbeitstag bei dir. Was passiert meistens?",
    answers: [
      ["Ich löse es selbst und schiebe alles andere nach hinten.", 0],
      ["Ich versuche parallel weiterzumachen und werde hektischer.", 1],
      ["Ich priorisiere neu und hole gezielt Unterstützung.", 2],
      ["Ich prüfe zuerst, ob es überhaupt meine Aufgabe ist.", 3]
    ]
  },
  {
    title: "Wie oft verschiebst du Pausen oder Erholung, weil vorher noch etwas erledigt werden muss?",
    answers: [
      ["Eigentlich fast immer.", 0],
      ["Mehrmals pro Woche.", 1],
      ["Nur in echten Ausnahmen.", 2],
      ["Selten – Erholung hat einen festen Platz.", 3]
    ]
  },
  {
    title: "Wie leicht fällt es dir, Verantwortung wirklich abzugeben, ohne anschließend alles zu kontrollieren?",
    answers: [
      ["Sehr schwer – am Ende mache ich vieles lieber selbst.", 0],
      ["Ich delegiere, kontrolliere aber eng nach.", 1],
      ["Bei klaren Aufgaben funktioniert es gut.", 2],
      ["Gut – Erwartungen und Entscheidungsräume sind geklärt.", 3]
    ]
  },
  {
    title: "Welcher Satz trifft deinen aktuellen Arbeitsmodus am ehesten?",
    answers: [
      ["Ich funktioniere – aber merke, dass die Reserven kleiner werden.", 0],
      ["Ich halte viel aus, brauche danach aber lange, um runterzukommen.", 1],
      ["Es ist fordernd, aber ich erkenne meine Grenzen meistens rechtzeitig.", 2],
      ["Ich kann Leistung und Erholung bewusst steuern.", 3]
    ]
  }
];

const profiles = {
  pressure: {
    title: "Du läufst aktuell im Dauerfeuer-Modus.",
    intro: "Du übernimmst schnell Verantwortung und funktionierst auch dann weiter, wenn die Belastung längst hoch ist. Genau diese Stärke kann zum Risiko werden, wenn Erholung regelmäßig auf später verschoben wird.",
    strength: "Du bist belastbar, entscheidungsfähig und übernimmst Verantwortung, wenn andere Orientierung brauchen.",
    warning: "Du gewöhnst dich möglicherweise an einen Stresspegel, der langfristig nicht als Normalzustand gedacht ist.",
    step: "Definiere für die kommenden sieben Tage eine feste Grenze, die nicht verhandelbar ist."
  },
  tension: {
    title: "Du bist im angespannten Leistungsmodus.",
    intro: "Du kannst Belastung grundsätzlich steuern, gerätst in intensiven Phasen aber schnell zurück in Kontrolle, Reaktion und Aufschub von Erholung.",
    strength: "Du reflektierst deinen Arbeitsmodus und erkennst bereits, dass Leistungsfähigkeit klare Grenzen und Prioritäten braucht.",
    warning: "Du reagierst häufig erst dann, wenn der Druck bereits deutlich spürbar ist.",
    step: "Wähle ein persönliches Frühwarnsignal und lege vorher fest, welche konkrete Reaktion darauf folgt."
  },
  stable: {
    title: "Du steuerst Belastung überwiegend stabil.",
    intro: "Du kannst priorisieren, Abstand herstellen und Verantwortung abgeben. Das schützt deine Energie.",
    strength: "Du trennst Dringlichkeit von echter Verantwortung und schaffst Raum zwischen äußerem Druck und deiner Reaktion.",
    warning: "Auch ein stabiler Modus kann kippen, wenn Ausnahmen zur neuen Normalität werden.",
    step: "Blocke die Gewohnheiten, die deine Stabilität schützen, genauso verbindlich wie einen wichtigen Geschäftstermin."
  }
};

const hero = document.getElementById("hero-screen");
const flow = document.getElementById("flow-screen");
const quiz = document.getElementById("quiz-screen");
const gate = document.getElementById("gate-screen");
const resultScreen = document.getElementById("result-screen");
const questionTitle = document.getElementById("question-title");
const answersWrap = document.getElementById("answers");
const progressBar = document.getElementById("progress-bar");
const counter = document.getElementById("counter");
const backButton = document.getElementById("back-button");
const phone = document.getElementById("phone");
const phoneLabel = document.getElementById("phone-label");
const consentText = document.getElementById("consent-text");

let currentQuestion = 0;
let selectedAnswers = [];
let deliveryMode = "email";

function showPanel(panel) {
  quiz.classList.toggle("hidden", panel !== "quiz");
  gate.classList.toggle("hidden", panel !== "gate");
  resultScreen.classList.toggle("hidden", panel !== "result");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const question = questions[currentQuestion];
  questionTitle.textContent = question.title;
  counter.textContent = `Frage ${currentQuestion + 1} von ${questions.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  backButton.style.visibility = currentQuestion === 0 ? "hidden" : "visible";
  answersWrap.innerHTML = "";

  question.answers.forEach(([text, score], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.dataset.letter = String.fromCharCode(65 + index);
    button.textContent = text;
    button.addEventListener("click", () => {
      selectedAnswers[currentQuestion] = score;
      if (currentQuestion < questions.length - 1) {
        currentQuestion += 1;
        renderQuestion();
      } else {
        showPanel("gate");
      }
    });
    answersWrap.appendChild(button);
  });
}

function setDeliveryMode(mode) {
  deliveryMode = mode;
  document.querySelectorAll(".choice").forEach(button => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
  const personal = mode === "personal";
  phone.required = personal;
  phoneLabel.textContent = personal ? "Telefonnummer" : "Telefonnummer · optional";
  consentText.textContent = personal
    ? "Ich möchte meine Auswertung erhalten und bin mit einer unverbindlichen persönlichen Kontaktaufnahme einverstanden."
    : "Ich möchte meine Auswertung erhalten und stimme der Verarbeitung meiner Angaben zu diesem Zweck zu.";
}

function calculateProfile() {
  const score = selectedAnswers.reduce((sum, value) => sum + value, 0);
  if (score <= 5) return "pressure";
  if (score <= 10) return "tension";
  return "stable";
}

function showResult(email) {
  const profile = profiles[calculateProfile()];
  document.getElementById("result-title").textContent = profile.title;
  document.getElementById("result-intro").textContent = profile.intro;
  document.getElementById("result-strength").textContent = profile.strength;
  document.getElementById("result-warning").textContent = profile.warning;
  document.getElementById("result-step").textContent = profile.step;
  document.getElementById("mail-confirmation").textContent = deliveryMode === "personal"
    ? `Demo: Die Auswertung würde an ${email} gesendet. Zusätzlich wäre eine persönliche Einordnung gewünscht.`
    : `Demo: Die Auswertung würde an ${email} gesendet. Dein Ergebnis siehst du sofort hier.`;
  showPanel("result");
}

document.getElementById("start-button").addEventListener("click", () => {
  hero.classList.add("hidden");
  flow.classList.remove("hidden");
  currentQuestion = 0;
  selectedAnswers = [];
  showPanel("quiz");
  renderQuestion();
});

backButton.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    renderQuestion();
  }
});

document.getElementById("email-choice").addEventListener("click", () => setDeliveryMode("email"));
document.getElementById("personal-choice").addEventListener("click", () => setDeliveryMode("personal"));

document.getElementById("lead-form").addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  showResult(String(formData.get("email")));
});

document.getElementById("restart-button").addEventListener("click", () => {
  document.getElementById("lead-form").reset();
  setDeliveryMode("email");
  flow.classList.add("hidden");
  hero.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("contact-button").addEventListener("click", () => {
  alert("Demo: Hier würde später die Terminbuchung oder Kontaktanfrage geöffnet werden.");
});