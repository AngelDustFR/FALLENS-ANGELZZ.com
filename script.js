
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  // MENU MOBILE
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      navigation.classList.toggle("active");
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("active");
      });
    });
  }

  // BOUTON ENTER
  document.querySelectorAll(".enter-button, #enterButton").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelector("#visuals")?.scrollIntoView({
        behavior: "smooth"
      });
    });
  });

  // AJOUT DES COUCHES DE GLITCH
  const corruption = document.createElement("div");
  corruption.className = "screen-corruption";
  body.appendChild(corruption);

  // TEXTES QUI SE CORROMPENT
  const glitchCharacters = "!<>_/#%&01[]{}$";

  function corruptText(element) {
    if (!element.dataset.originalText) {
      element.dataset.originalText = element.textContent;
    }

    const original = element.dataset.originalText;
    const position = Math.floor(Math.random() * original.length);

    if (original.length === 0) return;

    const corrupted =
      original.substring(0, position) +
      glitchCharacters[Math.floor(Math.random() * glitchCharacters.length)] +
      original.substring(position + 1);

    element.textContent = corrupted;

    setTimeout(() => {
      element.textContent = original;
    }, 160);
  }

  const glitchTargets = document.querySelectorAll(
    "h1, h2, h3, .brand, .tag-list span"
  );

  function randomTextGlitch() {
    const target = glitchTargets[
      Math.floor(Math.random() * glitchTargets.length)
    ];

    if (target) corruptText(target);

    setTimeout(randomTextGlitch, 700 + Math.random() * 2500);
  }

  randomTextGlitch();

  // PERTURBATION DE L'ÉCRAN
  function screenGlitch() {
    const shiftX = Math.random() * 8 - 4;
    const shiftY = Math.random() * 5 - 2.5;

    corruption.style.transform =
      `translate(${shiftX}px, ${shiftY}px)`;

    corruption.style.opacity = String(0.08 + Math.random() * 0.18);

    setTimeout(() => {
      corruption.style.transform = "translate(0, 0)";
      corruption.style.opacity = "0.15";
    }, 180);

    setTimeout(screenGlitch, 1800 + Math.random() * 4000);
  }

  screenGlitch();

  // CARTES QUI SUBISSENT DES INTERFÉRENCES
  document.querySelectorAll(
    ".card, .archive-card, .experiment-card, .release-card"
  ).forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.transform =
        `translate(${Math.random() * 6 - 3}px, -5px) skewX(-2deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // COMPTEUR 42
  const numberElements = document.querySelectorAll(
    ".hero-number, .system-warning"
  );

  numberElements.forEach(element => {
    element.dataset.signal = "42";
  });

  // PETITS MESSAGES DE SIGNAL
  const signals = [
    "SIGNAL LOST",
    "ERROR_42",
    "DATA CORRUPTED",
    "UNKNOWN SIGNAL",
    "SYSTEM FAILURE",
    "42 // 42 // 42"
  ];

  document.querySelectorAll("[data-signal-text]").forEach(element => {
    element.textContent =
      signals[Math.floor(Math.random() * signals.length)];
  });

  // LIENS INTERNES
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const destination = document.querySelector(link.getAttribute("href"));

      if (destination) {
        event.preventDefault();
        destination.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  console.log("FALLENZZ ANGELZZ // SYSTEM 42");
  console.log("SIGNAL STATUS: UNSTABLE");
});

