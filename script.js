
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navigation.classList.remove("open"));
});

document.querySelectorAll(".reveal").forEach(button => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);
    target.classList.toggle("hidden");
    button.textContent = target.classList.contains("hidden")
      ? "ACCESS SECRET FILE"
      : "CLOSE SECRET FILE";
  });
});

const screen = document.getElementById("screen");
const terminalForm = document.getElementById("terminal-form");
const commandInput = document.getElementById("command");

const commands = {
  help: "COMMANDS: help, whoami, past, vitra, liquida, future, project_001, ???, clear",
  whoami: "CREATOR: FALLENZZ ANGELZZ // ARTIST // WORLD BUILDER.",
  past: "PERSONAL LOG: A CREATOR. AN IMAGINATION. A WORLD UNDER CONSTRUCTION.",
  vitra: "VITRA // GLASS SPIDER // CAN SEPARATE AND REASSEMBLE ITS FRAGMENTS.",
  liquida: "LIQUIDA // BLACK LIQUID SPIDER // VITRA'S SISTER.",
  future: "FUTURE DATABASE: NEW MUSIC. NEW VISUALS. NEW PROJECTS.",
  project_001: "PROJECT 001 // TITLE REDACTED // STATUS: IN DEVELOPMENT.",
  "???": "ERROR 404 // YOU FOUND A FILE THAT WAS NOT SUPPOSED TO EXIST."
};

function output(text) {
  const p = document.createElement("p");
  p.textContent = text;
  p.className = "secret";
  screen.appendChild(p);
  screen.scrollTop = screen.scrollHeight;
}

terminalForm.addEventListener("submit", event => {
  event.preventDefault();

  const command = commandInput.value.trim().toLowerCase();
  if (!command) return;

  output("GUEST@FALLENZZ:~$ " + command);

  if (command === "clear") {
    screen.innerHTML = "";
  } else {
    output(commands[command] || "UNKNOWN COMMAND. TYPE help.");
  }

  commandInput.value = "";
});

// Demo only: the forms are not connected to an email service yet.
document.querySelectorAll(".site-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    form.querySelector(".form-result").textContent =
      "DEMO MODE: formulaire pas encore connecté.";
  });
});
