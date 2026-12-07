document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.getElementById("chatbotToggle");
    const closeBtn = document.getElementById("chatbotClose");
    const chatWindow = document.getElementById("chatbotWindow");
    const chatForm = document.getElementById("chatbotForm");
    const chatInput = document.getElementById("chatbotInput");
    const messagesBox = document.getElementById("chatbotMessages");
    const suggestionButtons = document.querySelectorAll(".suggestion-button");

    if (!toggleBtn || !chatWindow) return;

    function toggleChat(forceOpen) {
        const isOpen = typeof forceOpen === "boolean"
            ? forceOpen
            : !chatWindow.classList.contains("open");
        chatWindow.classList.toggle("open", isOpen);
        if (isOpen && chatInput) {
            chatInput.focus();
        }
    }

    function appendMessage(text, sender) {
        if (!messagesBox) return;

        const wrapper = document.createElement("div");
        wrapper.className = "chat-message " + (sender === "user" ? "user-message" : "assistant-message");

        if (sender !== "user") {
            const avatar = document.createElement("div");
            avatar.className = "message-avatar";
            avatar.textContent = "P";
            wrapper.appendChild(avatar);
        }

        const content = document.createElement("div");
        content.className = "message-content";

        const p = document.createElement("p");
        p.textContent = text;
        content.appendChild(p);

        const time = document.createElement("span");
        time.className = "message-time";
        time.textContent = "Just now";
        content.appendChild(time);

        wrapper.appendChild(content);
        messagesBox.appendChild(wrapper);
        messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    function getSafetyReply(question) {
        const q = question.toLowerCase();
        if (q.includes("fee") || q.includes("pay") || q.includes("money")) {
            return "Never pay registration, training, or equipment fees to get a job. Legitimate employers do not charge candidates to apply or onboard.";
        }
        if (q.includes("red flag") || q.includes("warning")) {
            return "Common red flags include vague job descriptions, unusually high pay for minimal effort, free webmail recruiter addresses, and instant offers without a real interview.";
        }
        if (q.includes("scam") || q.includes("identify")) {
            return "Verify the company's official website and domain, check the recruiter's identity on LinkedIn, and use PURSUIT's Analyse a Job tool before sharing personal documents.";
        }
        return "Always verify the company domain, avoid upfront payments, and never share sensitive IDs or bank details before an official offer is confirmed.";
    }

    function handleUserQuestion(text) {
        const trimmed = text.trim();
        if (!trimmed) return;
        appendMessage(trimmed, "user");
        setTimeout(function () {
            appendMessage(getSafetyReply(trimmed), "assistant");
        }, 250);
    }

    toggleBtn.addEventListener("click", function () {
        toggleChat();
    });

    if (closeBtn) {
        closeBtn.addEventListener("click", function () {
            toggleChat(false);
        });
    }

    suggestionButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            handleUserQuestion(btn.textContent);
        });
    });

    if (chatForm && chatInput) {
        chatForm.addEventListener("submit", function (event) {
            event.preventDefault();
            handleUserQuestion(chatInput.value);
            chatInput.value = "";
        });
    }
});
