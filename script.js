const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

const API_KEY = ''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;

async function getAIResponse(prompt) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }]
        })
    });
    const data = await response.json();
    return data.choices[0].message.content;
}

function appendMessage(text, type) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', type);
    msgDiv.innerText = text;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

sendBtn.addEventListener('click', async () => {
    const text = userInput.value;
    if (!text) return;

    appendMessage(text, 'user-message');
    userInput.value = '';

    const aiResponse = await getAIResponse(text);
    appendMessage(aiResponse, 'ai-message');
});

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendBtn.click();
});