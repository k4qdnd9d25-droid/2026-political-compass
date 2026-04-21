const questions = [
  {
    text: "People should feel pride in their home country and national heritage.",
    x: 2,
    y: 0,
  },
  {
    text: "Global organizations such as the World Economic Forum and international climate institutions generally work to improve humanity.",
    x: -2,
    y: 0,
  },
  {
    text: "The human body and natural human form should be respected rather than redesigned.",
    x: 0,
    y: -2,
  },
  {
    text: "Humanity should eventually transcend its biological limitations.",
    x: 0,
    y: 2,
  },
  {
    text: "Humanity should think of itself as part of a larger cosmic civilization, not only as an Earth-bound species.",
    x: -1,
    y: 2,
  },
  {
    text: "Modern mental health problems are partly caused by humans living in ways that conflict with our natural needs.",
    x: 0,
    y: -2,
  },
  {
    text: "Urbanization has generally improved society.",
    x: -1,
    y: 2,
  },
  {
    text: "Life would be better without smartphones.",
    x: 0,
    y: -2,
  },
  {
    text: "Modern pharmaceutical medicine has been a major benefit to humanity.",
    x: 0,
    y: 2,
  },
  {
    text: "The nuclear family is one of the best ways to organize society.",
    x: 1,
    y: -2,
  },
  {
    text: "International institutions should have more authority to solve problems that individual nations cannot solve alone.",
    x: -2,
    y: 0,
  },
  {
    text: "National governments should never surrender major decision-making power to international organizations.",
    x: 2,
    y: 0,
  },
  {
    text: "Humanity's long-term future depends more on global cooperation than national competition.",
    x: -2,
    y: 0,
  },
  {
    text: "A country should prioritize its own citizens over foreigners in almost all political decisions.",
    x: 2,
    y: 0,
  },
  {
    text: "Climate change requires countries to accept binding international rules.",
    x: -2,
    y: -1,
  },
  {
    text: "Domestic manufacturing should be protected even if consumer goods become more expensive.",
    x: 2,
    y: 0,
  },
  {
    text: "Immigration generally strengthens a society by bringing in new people, ideas, and cultures.",
    x: -2,
    y: 0,
  },
  {
    text: "A country has the right to strictly control who enters and settles within its borders.",
    x: 2,
    y: 0,
  },
  {
    text: "A shared national culture is necessary for a society to remain stable.",
    x: 2,
    y: -1,
  },
  {
    text: "People have moral obligations to humanity as a whole, not only to their own nation.",
    x: -2,
    y: 0,
  },
  {
    text: "International courts should be able to hold national leaders accountable.",
    x: -2,
    y: 0,
  },
  {
    text: "A nation should preserve its historic culture even if doing so limits global integration.",
    x: 2,
    y: -1,
  },
  {
    text: "A global crisis should be handled by global institutions, not only national governments.",
    x: -2,
    y: 0,
  },
  {
    text: "Artificial intelligence should be used to help manage public services and infrastructure.",
    x: 0,
    y: 2,
  },
  {
    text: "Human nature is something to improve, not merely preserve.",
    x: 0,
    y: 2,
  },
  {
    text: "Genetic engineering could responsibly improve the human condition.",
    x: 0,
    y: 2,
  },
  {
    text: "Space colonization should be a major priority for humanity.",
    x: -1,
    y: 2,
  },
  {
    text: "Modern life has disconnected people from their bodies.",
    x: 0,
    y: -2,
  },
  {
    text: "The food system should move away from industrial processing and toward local production.",
    x: 1,
    y: -2,
  },
  {
    text: "It is better to adapt society to human biology than to adapt humans to technology.",
    x: 0,
    y: -2,
  },
  {
    text: "Medical enhancement should be available even when it goes beyond curing disease.",
    x: 0,
    y: 2,
  },
  {
    text: "People would be healthier if they lived closer to natural cycles of sleep, food, and work.",
    x: 0,
    y: -2,
  },
  {
    text: "Nature should not be treated mainly as a resource for human projects.",
    x: -1,
    y: -2,
  },
  {
    text: "Brain-computer interfaces could be a positive step in human evolution.",
    x: 0,
    y: 2,
  },
  {
    text: "Society should be cautious about technologies that permanently change the human body.",
    x: 0,
    y: -2,
  },
  {
    text: "Human beings need limits, traditions, and rituals to stay psychologically healthy.",
    x: 1,
    y: -2,
  },
  {
    text: "A strong nation should lead the world in artificial intelligence and advanced technology.",
    x: 2,
    y: 2,
  },
  {
    text: "Global cooperation is necessary to safely govern artificial intelligence.",
    x: -2,
    y: 2,
  },
  {
    text: "Countries should protect traditional farming from global agribusiness and automation.",
    x: 2,
    y: -2,
  },
  {
    text: "The world needs international rules limiting genetic engineering and human enhancement.",
    x: -2,
    y: -1,
  },
  {
    text: "Local communities should have more control over food, medicine, and schooling.",
    x: 2,
    y: -2,
  },
  {
    text: "A nation that loses control of its technology loses control of its future.",
    x: 2,
    y: 2,
  },
  {
    text: "Environmental protection should be enforced globally, even against national governments.",
    x: -2,
    y: -2,
  },
  {
    text: "Technological progress should serve the nation before it serves humanity as a whole.",
    x: 2,
    y: 2,
  },
  {
    text: "A country should be willing to reject global standards to preserve its way of life.",
    x: 2,
    y: -1,
  },
];

const answers = [
  { label: "Strongly Disagree", value: -2 },
  { label: "Disagree", value: -1 },
  { label: "Neutral", value: 0 },
  { label: "Agree", value: 1 },
  { label: "Strongly Agree", value: 2 },
];

const introScreen = document.querySelector("#introScreen");
const quizScreen = document.querySelector("#quizScreen");
const resultsScreen = document.querySelector("#resultsScreen");
const startButton = document.querySelector("#startButton");
const backButton = document.querySelector("#backButton");
const skipButton = document.querySelector("#skipButton");
const restartButton = document.querySelector("#restartButton");
const copyButton = document.querySelector("#copyButton");
const questionText = document.querySelector("#questionText");
const progressLabel = document.querySelector("#progressLabel");
const progressBar = document.querySelector("#progressBar");
const answerGrid = document.querySelector("#answerGrid");
const resultTitle = document.querySelector("#resultTitle");
const resultDescription = document.querySelector("#resultDescription");
const xScoreLabel = document.querySelector("#xScoreLabel");
const yScoreLabel = document.querySelector("#yScoreLabel");
const resultPoint = document.querySelector("#resultPoint");

let currentQuestion = 0;
let responses = Array(questions.length).fill(null);
let lastResult = null;

function showScreen(screen) {
  introScreen.classList.toggle("hidden", screen !== "intro");
  quizScreen.classList.toggle("hidden", screen !== "quiz");
  resultsScreen.classList.toggle("hidden", screen !== "results");
}

function renderQuestion() {
  const question = questions[currentQuestion];
  questionText.textContent = question.text;
  progressLabel.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
  backButton.disabled = currentQuestion === 0;

  answerGrid.innerHTML = "";
  answers.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = answer.label;
    button.addEventListener("click", () => recordAnswer(answer.value));
    answerGrid.append(button);
  });
}

function recordAnswer(value) {
  responses[currentQuestion] = value;

  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    return;
  }

  progressBar.style.width = "100%";
  renderResults();
}

function calculateScores() {
  let xRaw = 0;
  let yRaw = 0;
  let xMax = 0;
  let yMax = 0;

  questions.forEach((question, index) => {
    const response = responses[index] ?? 0;
    xRaw += response * question.x;
    yRaw += response * question.y;
    xMax += Math.abs(question.x) * 2;
    yMax += Math.abs(question.y) * 2;
  });

  const x = xMax === 0 ? 0 : Math.round((xRaw / xMax) * 100);
  const y = yMax === 0 ? 0 : Math.round((yRaw / yMax) * 100);

  return { x, y };
}

function getResult(x, y) {
  const xSoft = Math.abs(x) < 15;
  const ySoft = Math.abs(y) < 15;

  if (xSoft && ySoft) {
    return {
      title: "Civic Synthesist",
      description:
        "You sit near the center of this compass, balancing national and global concerns while seeing value in both technological progress and natural limits.",
    };
  }

  if (xSoft) {
    return y >= 0
      ? {
          title: "Technological Pluralist",
          description:
            "You lean toward technological advancement without strongly favoring either national sovereignty or global governance as the main organizing principle.",
        }
      : {
          title: "Natural Pluralist",
          description:
            "You lean toward embodied, ecological, or traditional ways of life without strongly anchoring that view in either nationalism or globalism.",
        };
  }

  if (ySoft) {
    return x >= 0
      ? {
          title: "Civic Nationalist",
          description:
            "You place real importance on national identity, sovereignty, and social cohesion, while staying comparatively mixed on technology and natural limits.",
        }
      : {
          title: "Global Civicist",
          description:
            "You favor international cooperation and humanity-wide problem solving, while staying comparatively mixed on technology and natural limits.",
        };
  }

  if (x >= 0 && y >= 0) {
    return {
      title: "National Technologist",
      description:
        "You favor national sovereignty, strength, and cultural cohesion while also seeing technology, industry, and human enhancement as major engines of the future.",
    };
  }

  if (x < 0 && y >= 0) {
    return {
      title: "Global Technologist",
      description:
        "You favor global cooperation, planetary-scale institutions, and a future shaped by technological progress, artificial intelligence, medicine, and space-age thinking.",
    };
  }

  if (x < 0 && y < 0) {
    return {
      title: "Global Naturalist",
      description:
        "You favor humanity-wide cooperation while emphasizing ecology, public health, human limits, and ways of living that fit our biological and social nature.",
    };
  }

  return {
    title: "National Naturalist",
    description:
      "You favor national identity, tradition, local continuity, and social cohesion while emphasizing natural human limits, family, land, and inherited ways of life.",
  };
}

function labelAxis(value, negative, positive) {
  const intensity = Math.abs(value);
  const side = value < 0 ? negative : positive;
  if (intensity < 15) return `Balanced ${negative}/${positive}: ${value}`;
  if (intensity < 45) return `Leaning ${side}: ${value}`;
  if (intensity < 75) return `${side}: ${value}`;
  return `Strong ${side}: ${value}`;
}

function renderResults() {
  const { x, y } = calculateScores();
  const result = getResult(x, y);
  lastResult = { ...result, x, y };

  resultTitle.textContent = result.title;
  resultDescription.textContent = result.description;
  xScoreLabel.textContent = labelAxis(x, "Globalist", "Nationalist");
  yScoreLabel.textContent = labelAxis(y, "Naturalist", "Technologist");

  resultPoint.style.left = `${((x + 100) / 200) * 100}%`;
  resultPoint.style.top = `${100 - ((y + 100) / 200) * 100}%`;
  resultPoint.style.transform = "translate(-50%, -50%)";

  showScreen("results");
}

startButton.addEventListener("click", () => {
  currentQuestion = 0;
  responses = Array(questions.length).fill(null);
  showScreen("quiz");
  renderQuestion();
});

backButton.addEventListener("click", () => {
  if (currentQuestion === 0) return;
  currentQuestion -= 1;
  renderQuestion();
});

skipButton.addEventListener("click", () => recordAnswer(0));

restartButton.addEventListener("click", () => {
  currentQuestion = 0;
  responses = Array(questions.length).fill(null);
  showScreen("quiz");
  renderQuestion();
});

copyButton.addEventListener("click", async () => {
  if (!lastResult) return;

  const text = `2026 Political Compass Result: ${lastResult.title}
Globalist/Nationalist: ${lastResult.x}
Naturalist/Technologist: ${lastResult.y}`;

  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "Copied";
    window.setTimeout(() => {
      copyButton.textContent = "Copy Result";
    }, 1400);
  } catch {
    copyButton.textContent = "Copy Failed";
    window.setTimeout(() => {
      copyButton.textContent = "Copy Result";
    }, 1400);
  }
});
