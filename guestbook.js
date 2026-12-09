const wall = document.getElementById("wall");
const form = document.getElementById("guestbook-form");
const nickname = document.getElementById("nickname");
const message = document.getElementById("message");
const charCount = document.getElementById("char-count");
const formStatus = document.getElementById("form-status");

const allowedColors = [
    "yellow",
    "lavender",
    "pink",
    "green",
    "blue"
];

message.addEventListener("input", () => {
    charCount.textContent =
        `${message.value.length} / 250 characters`;
});

function createNote(name, text, color) {
    const note = document.createElement("div");

    note.classList.add("note");

    if (allowedColors.includes(color)) {
        note.classList.add(color);
    } else {
        note.classList.add("yellow");
    }

    const pin = document.createElement("span");
    pin.classList.add("pin");

    const content = document.createElement("p");
    content.textContent = text;

    const signature = document.createElement("div");
    signature.classList.add("signature");
    signature.textContent = `- ${name}`;

    note.append(pin, content, signature);

    wall.prepend(note);
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const name = nickname.value.trim() || "Anonymous";
    const text = message.value.trim();
    const color = new FormData(form).get("color");

    if (!text || text.length > 250 || name.length > 30) {
        formStatus.textContent = "Please enter a valid message.";
        return;
    }

    createNote(name, text, color);

    form.reset();

    charCount.textContent = "0 / 250 characters";

    formStatus.textContent = "Your note has been pinned!";
});
