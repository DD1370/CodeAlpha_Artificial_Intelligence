
// Open the chatbot section
function openChat() {
    const chatSection = document.getElementById("chat");

    chatSection.scrollIntoView({
        behavior: "smooth"
    });

    // Automatically focus on the input box
    document.getElementById("userInput").focus();
}


// Send a user message
async function sendMessage() {

    const input = document.getElementById("userInput");
    const message = input.value.trim();

    // Don't send an empty message
    if (message === "") {
        return;
    }

    const chatMessages = document.getElementById("chatMessages");

    // Create a new message element
    const userMessage = document.createElement("div");

    userMessage.classList.add("user-message");
    userMessage.textContent = message;

    // Add the message to the chat
    chatMessages.appendChild(userMessage);

    // Clear the input field
    input.value = "";

    // Scroll to the latest message
    chatMessages.scrollTop = chatMessages.scrollHeight;

    showTypingIndicator();

   // Send the question to Flask
try {
    const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            question: message
        })
    });

    const data = await response.json();

    if (!response.ok) {
    throw new Error(data.error || "Something went wrong");
}
    // Keep the typing animation visible for at least 1 second
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Remove typing indicator
    const typingIndicator = document.getElementById("typingIndicator");

    if (typingIndicator) {
        typingIndicator.remove();
    }

    // Display the actual answer
    addBotMessage(data.answer);

} catch (error) {
    console.error("Error:", error);

    // Remove typing indicator
    const typingIndicator = document.getElementById("typingIndicator");

    if (typingIndicator) {
        typingIndicator.remove();
    }

    addBotMessage("Sorry! Something went wrong. Please try again.");
}
}



function addBotMessage(message) {

    const chatMessages = document.getElementById("chatMessages");

    // Create a wrapper for avatar and message
    const messageRow = document.createElement("div");
    messageRow.classList.add("bot-message-row");

    // Create the robot avatar
    const avatar = document.createElement("img");
    avatar.src = "assets/avatars/welcome.jpg";
    avatar.classList.add("chat-avatar");
    avatar.alt = "DoubtBot";

    // Create the message bubble
    const botMessage = document.createElement("div");
    botMessage.classList.add("bot-message");
    botMessage.textContent = message;

    // Add avatar and message to the wrapper
    messageRow.appendChild(avatar);
    messageRow.appendChild(botMessage);

    // Display everything
    chatMessages.appendChild(messageRow);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {

    const chatMessages = document.getElementById("chatMessages");

    const typingRow = document.createElement("div");
    typingRow.classList.add("bot-message-row");
    typingRow.id = "typingIndicator";

    const typingBubble = document.createElement("div");
    typingBubble.classList.add("typing-indicator");

    typingBubble.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;

    typingRow.appendChild(typingBubble);

    chatMessages.appendChild(typingRow);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// Send message when Enter key is pressed
document.getElementById("userInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
