document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const chatContainer = document.getElementById('chat-container');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const settingsBtn = document.getElementById('settings-btn');
    
    const apiModal = document.getElementById('api-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const apiKeyInput = document.getElementById('api-key-input');
    const saveKeyBtn = document.getElementById('save-key-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');

    // State
    let apiKey = localStorage.getItem('gemini_api_key') || '';
    let chatHistory = []; 

    // Initialize UI
    if (!apiKey) {
        setTimeout(() => apiModal.classList.add('active'), 100);
    }
    updateSendButtonState();

    // Event Listeners
    settingsBtn.addEventListener('click', () => {
        apiKeyInput.value = apiKey;
        apiModal.classList.add('active');
    });

    const closeModal = () => apiModal.classList.remove('active');
    closeModalBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    saveKeyBtn.addEventListener('click', () => {
        const key = apiKeyInput.value.trim();
        if (key) {
            apiKey = key;
            localStorage.setItem('gemini_api_key', apiKey);
            apiModal.classList.remove('active');
        } else {
            alert('Please enter a valid API key.');
        }
    });

    userInput.addEventListener('input', updateSendButtonState);

    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault(); // Prevent newline
            if (!sendBtn.disabled) {
                sendMessage();
            }
        }
    });

    sendBtn.addEventListener('click', sendMessage);

    function updateSendButtonState() {
        sendBtn.disabled = userInput.value.trim() === '';
    }

    async function sendMessage() {
        const text = userInput.value.trim();
        if (!text) return;

        if (!apiKey) {
            apiModal.classList.add('active');
            return;
        }

        appendMessage(text, 'user');
        userInput.value = '';
        updateSendButtonState();

        chatHistory.push({ role: 'user', parts: [{ text }] });

        const typingId = showTypingIndicator();

        try {
            const responseText = await fetchGeminiResponse();
            removeTypingIndicator(typingId);
            appendMessage(responseText, 'ai');
            chatHistory.push({ role: 'model', parts: [{ text: responseText }] });
        } catch (error) {
            removeTypingIndicator(typingId);
            appendMessage(error.message, 'error');
        }
    }

    function appendMessage(text, sender) {
        const row = document.createElement('div');
        row.className = `message-row ${sender}-message`;
        
        const wrapper = document.createElement('div');
        wrapper.className = 'message-content-wrapper';

        const avatar = document.createElement('div');
        avatar.className = `avatar ${sender}-avatar`;
        
        if (sender === 'user') {
            avatar.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';
        } else if (sender === 'error') {
            avatar.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>';
            row.classList.add('ai-message'); // Give errors same background as AI
        } else {
            avatar.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2z"></path><path d="M19 14v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4"></path><path d="M12 14v8"></path><path d="M5 10h14"></path><path d="M8 10v4"></path><path d="M16 10v4"></path></svg>';
        }

        const body = document.createElement('div');
        body.className = 'message-body markdown-body';
        
        if (sender === 'error') {
            body.innerHTML = `<p class="error-text"><strong>Error:</strong> ${escapeHTML(text)}</p>`;
        } else {
            body.innerHTML = parseBasicMarkdown(escapeHTML(text));
        }

        wrapper.appendChild(avatar);
        wrapper.appendChild(body);
        row.appendChild(wrapper);
        chatContainer.appendChild(row);
        
        scrollToBottom();
    }

    function showTypingIndicator() {
        const id = 'typing-' + Date.now();
        const row = document.createElement('div');
        row.className = 'message-row ai-message';
        row.id = id;

        row.innerHTML = `
            <div class="message-content-wrapper">
                <div class="avatar ai-avatar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2z"></path><path d="M19 14v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4"></path><path d="M12 14v8"></path><path d="M5 10h14"></path><path d="M8 10v4"></path><path d="M16 10v4"></path></svg>
                </div>
                <div class="message-body">
                    <div class="typing-indicator">
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                    </div>
                </div>
            </div>
        `;
        
        chatContainer.appendChild(row);
        scrollToBottom();
        return id;
    }

    function removeTypingIndicator(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }

    function scrollToBottom() {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    async function fetchGeminiResponse() {
        const modelsUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
        const modelsRes = await fetch(modelsUrl);
        
        if (!modelsRes.ok) {
            throw new Error('Failed to fetch available models. Please verify your API key.');
        }
        
        const modelsData = await modelsRes.json();
        const availableModels = modelsData.models
            .filter(m => m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent'))
            .map(m => m.name);
            
        if (availableModels.length === 0) {
            throw new Error('No compatible models found for this API key.');
        }

        let selectedModel = availableModels.find(m => m.includes('1.5-flash')) || 
                            availableModels.find(m => m.includes('gemini-1.5')) || 
                            availableModels.find(m => m.includes('gemini-1.0-pro')) || 
                            availableModels[0];

        const url = `https://generativelanguage.googleapis.com/v1beta/${selectedModel}:generateContent?key=${apiKey}`;
        
        const requestBody = {
            contents: chatHistory
        };

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates.length > 0) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('Unexpected API response format');
        }
    }

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    function parseBasicMarkdown(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>');
    }
});
