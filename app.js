const DAD_JOKES = [
  {
    setup: "Why don't scientists trust atoms?",
    punchline: "Because they make up everything.",
  },
  {
    setup: "What do you call a fake noodle?",
    punchline: "An impasta.",
  },
  {
    setup: "Why did the scarecrow win an award?",
    punchline: "He was outstanding in his field.",
  },
  {
    setup: "I used to hate facial hair…",
    punchline: "But then it grew on me.",
  },
  {
    setup: "Why don't eggs tell jokes?",
    punchline: "They'd crack each other up.",
  },
  {
    setup: "What do you call cheese that isn't yours?",
    punchline: "Nacho cheese.",
  },
  {
    setup: "Why did the bicycle fall over?",
    punchline: "It was two-tired.",
  },
  {
    setup: "What do you call a bear with no teeth?",
    punchline: "A gummy bear.",
  },
  {
    setup: "Why can't your nose be 12 inches long?",
    punchline: "Because then it would be a foot.",
  },
  {
    setup: "What did the ocean say to the beach?",
    punchline: "Nothing — it just waved.",
  },
  {
    setup: "Why did the coffee file a police report?",
    punchline: "It got mugged.",
  },
  {
    setup: "What do you call a factory that makes okay products?",
    punchline: "A satisfactory.",
  },
  {
    setup: "Why did the math book look so sad?",
    punchline: "It had too many problems.",
  },
  {
    setup: "What do you call a fish wearing a bowtie?",
    punchline: "So-fish-ticated.",
  },
  {
    setup: "Why don't skeletons fight each other?",
    punchline: "They don't have the guts.",
  },
  {
    setup: "What did one wall say to the other?",
    punchline: "I'll meet you at the corner.",
  },
  {
    setup: "Why did the golfer bring two pairs of pants?",
    punchline: "In case he got a hole in one.",
  },
  {
    setup: "What do you call a can opener that doesn't work?",
    punchline: "A can't opener.",
  },
  {
    setup: "Why did the tomato turn red?",
    punchline: "Because it saw the salad dressing.",
  },
  {
    setup: "What do you call a belt made of watches?",
    punchline: "A waist of time.",
  },
  {
    setup: "Why did the cookie go to the doctor?",
    punchline: "Because it felt crumbly.",
  },
  {
    setup: "What do you call a boomerang that won't come back?",
    punchline: "A stick.",
  },
  {
    setup: "Why don't oysters donate to charity?",
    punchline: "Because they're shellfish.",
  },
  {
    setup: "What did the janitor say when he jumped out of the closet?",
    punchline: "Supplies!",
  },
  {
    setup: "Why did the stadium get hot after the game?",
    punchline: "All the fans left.",
  },
  {
    setup: "What do you call a parade of rabbits hopping backwards?",
    punchline: "A receding hare-line.",
  },
  {
    setup: "Why did the picture go to jail?",
    punchline: "Because it was framed.",
  },
  {
    setup: "What do you call a sleeping bull?",
    punchline: "A bulldozer.",
  },
  {
    setup: "Why did the invisible man turn down the job offer?",
    punchline: "He couldn't see himself doing it.",
  },
  {
    setup: "What do you call a pony with a sore throat?",
    punchline: "A little hoarse.",
  },
];

const BURSTS = ["GROAN!", "POW!", "ZING!", "OOF!", "YEESH!", "DAD!"];

const setupEl = document.getElementById("joke-setup");
const punchlineEl = document.getElementById("joke-punchline");
const bubbleEl = document.getElementById("joke-bubble");
const burstEl = document.getElementById("burst");
const btnEl = document.getElementById("joke-btn");
const hintEl = document.getElementById("hint");

let lastIndex = -1;
let revealTimeout;

function pickJoke() {
  let index;
  do {
    index = Math.floor(Math.random() * DAD_JOKES.length);
  } while (index === lastIndex && DAD_JOKES.length > 1);
  lastIndex = index;
  return DAD_JOKES[index];
}

function resetBubble() {
  punchlineEl.classList.add("hidden");
  punchlineEl.textContent = "";
  bubbleEl.classList.remove("reveal");
  burstEl.classList.add("hidden");
}

function showJoke(joke) {
  resetBubble();
  setupEl.textContent = joke.setup;
  punchlineEl.textContent = joke.punchline;

  bubbleEl.classList.add("shake");
  burstEl.textContent = BURSTS[Math.floor(Math.random() * BURSTS.length)];
  burstEl.classList.remove("hidden");

  clearTimeout(revealTimeout);
  revealTimeout = setTimeout(() => {
    punchlineEl.classList.remove("hidden");
    bubbleEl.classList.add("reveal");
    bubbleEl.classList.remove("shake");
    hintEl.textContent = "Still reading? That's dedication.";
  }, 600);
}

async function fetchApiJoke() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  try {
    const res = await fetch("https://icanhazdadjoke.com/", {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    const data = await res.json();
    const text = data.joke?.trim();
    if (!text) return null;

    const split = text.match(/^(.+?[.!?])\s+(.+)$/s);
    if (split) {
      return { setup: split[1], punchline: split[2] };
    }
    return { setup: text, punchline: "…and that's the whole joke. You're welcome." };
  } catch {
    clearTimeout(timeout);
    return null;
  }
}

async function generateJoke() {
  btnEl.disabled = true;
  btnEl.classList.add("pressed");
  setupEl.textContent = "Consulting the Dad Council…";
  resetBubble();

  const apiJoke = await fetchApiJoke();
  const joke = apiJoke ?? pickJoke();

  showJoke(joke);
  btnEl.disabled = false;
  btnEl.classList.remove("pressed");
}

btnEl.addEventListener("click", generateJoke);
