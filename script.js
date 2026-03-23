"use strict";

const messageArea = document.getElementById("messageArea");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendButton");
const imageBtn = document.getElementById("imageButton");
const imageUpload = document.getElementById("imageUpload");
const voiceBtn = document.getElementById("voiceButton");
const langBtns = document.querySelectorAll(".lang-btn");

let currentLanguage = "en";

/* ---- SEND MESSAGE ---- */
sendBtn.addEventListener("click", sendMessage);

function sendMessage() {
    const msg = messageInput.value.trim();
    if (!msg) return;

    addMessage(msg, "user");
    saveMessage("user", msg);   // ⬅ save to DB

    messageInput.value = "";

    setTimeout(() => {
        const reply = "This is a stored bot reply 🤖";
        addMessage(reply, "bot");
        saveMessage("bot", reply);  // ⬅ save bot msg
    }, 700);
}


/* ---- ADD MESSAGE ---- */
function addMessage(text, type) {
    const div = document.createElement("div");
    div.className = `message ${type}-message`;
    div.innerText = text;
    messageArea.appendChild(div);
    messageArea.scrollTop = messageArea.scrollHeight;
}

/* ---- IMAGE UPLOAD ---- */
imageBtn.addEventListener("click", () => imageUpload.click());

imageUpload.addEventListener("change", () => {
    addMessage("📷 Image uploaded successfully", "user");
});

/* ---- LANGUAGE CHANGE ---- */
langBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        langBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentLanguage = btn.dataset.lang;
        addMessage(`Language set to ${currentLanguage.toUpperCase()}`, "bot");
    });
});
window.onload = () => {
    loadMessages();

    setTimeout(() => {
        addMessage(
            "✨ Namaste! I'm Gyan Sarthi, your campus assistant.",
            "bot"
        );
    }, 500);
};

async function saveMessage(sender, text) {
    await fetch("http://localhost:3000/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            sender,
            message: text,
            language: currentLanguage
        })
    });
}
async function loadMessages() {
    const res = await fetch("http://localhost:3000/messages");
    const data = await res.json();

    data.forEach(m => {
        addMessage(m.message, m.sender);
    });
}

window.onload = loadMessages;
