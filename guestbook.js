form.addEventListener("submit", event => {
    event.preventDefault();

    const name = nickname.value.trim() || "Anonymous";
    const text = message.value.trim();
    const color = new FormData(form).get("color");

    if (!text || text.length > 250 || name.length > 30) {
        status.textContent = "Please enter a valid message.";
        return;
    }

    createNote(name, text, color);

    form.reset();

    charCount.textContent = "0 / 250 characters";

    status.textContent = "Your note has been pinned!";
});
