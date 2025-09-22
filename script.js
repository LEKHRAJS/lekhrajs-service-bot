// ⚠️ PASTE YOUR NEW, PRIVATE API KEY HERE
const API_KEY = "AIzaSyDDPGgwKVZHZdSq5lAKhhJpHTubhTxhmsk";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`;

const sendButton = document.getElementById('send-button');
const userInput = document.getElementById('user-input');
const chatLog = document.getElementById('chat-log');

// Function to add a message to the chat log
function addMessage(message, sender) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', sender === 'user' ? 'user-message' : 'bot-message');
    
    const p = document.createElement('p');
    p.textContent = message;
    messageElement.appendChild(p);
    
    chatLog.appendChild(messageElement);
    chatLog.scrollTop = chatLog.scrollHeight; // Auto-scroll to the latest message
}

// Function to send a message to the Gemini API
async function sendMessageToGemini() {
    const message = userInput.value.trim();
    if (message === '') return;

    addMessage(message, 'user');
    userInput.value = ''; // Clear the input field

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: message
                    }]
                }]
            }),
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        const botResponse = data.candidates[0].content.parts[0].text;
        addMessage(botResponse, 'bot');

    } catch (error) {
        console.error('Error:', error);
        addMessage('Sorry, something went wrong. Please try again.', 'bot');
    }
}

// Event listeners
sendButton.addEventListener('click', sendMessageToGemini);
userInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        sendMessageToGemini();
    }
});