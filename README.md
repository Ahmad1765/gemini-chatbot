# 🤖 Gemini AI Chatbot

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Gemini API](https://img.shields.io/badge/Gemini%20API-4285F4?style=for-the-badge&logo=google&logoColor=white)

A responsive, elegant, and frontend-only web application that integrates directly with the Google Gemini API to provide an intelligent, interactive chatbot experience. Built to fulfill the requirements of AWT Assignment 2.

## ✨ Features

- **Premium UI/UX**: Uses modern CSS variables, glassmorphism, responsive flexbox layouts, and sleek micro-animations.
- **Context Aware Conversations**: Maintains a complete chat history, allowing the AI to understand and remember previous context.
- **Secure API Configuration**: Implements secure local storage (`localStorage`) for API keys without hardcoding them in the source.
- **Markdown Rendering**: Capable of highlighting text, structuring output, and displaying inline code snippets natively.
- **Responsive Design**: Works perfectly across mobile, tablet, and desktop viewports.

## 🚀 Setup Instructions

Since this is a frontend-only application using standard HTML/CSS/JS, no Node.js or special servers are required to run it.

1. **Get an API Key**:
   - Go to [Google AI Studio](https://aistudio.google.com).
   - Sign in with your Google account and generate an API key.
   
2. **Run the Application**:
   - Simply double-click the `index.html` file to open it in your web browser.
   - *Alternatively*, use a local server like VS Code's "Live Server" extension for the best development experience.

3. **Configure the API Key**:
   - Upon loading, the app will prompt you for your API key. 
   - Enter the key. It will be securely saved in your browser's `localStorage` so you don't have to enter it every time.
   - You can update it anytime using the ⚙️ Settings icon in the top right corner.

---

## 📚 Viva Preparation Guide

Here is a quick reference guide covering all technical aspects of the project.

### 1. What is Gemini API?
Gemini is Google's latest multimodal large language model. The Gemini API allows developers to integrate Google's cutting-edge AI capabilities into their own applications to generate text, translate languages, and answer questions contextually.

### 2. How Gemini API is integrated into the project
We use JavaScript's built-in `fetch` API to make HTTP POST requests directly to Google's REST API endpoint. We are utilizing the `gemini-pro` model which is highly optimized for text-generation.

### 3. How requests are sent to the API
When the user clicks "Send", we capture the input text, wrap it in a specific JSON structure required by Gemini (`{ contents: [...] }`), and send it via an asynchronous `POST` request to:
`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_API_KEY`.

### 4. How responses are received and displayed
The `fetch` API returns a Promise. We `await` the response, parse the JSON payload, and extract the generated text from `data.candidates[0].content.parts[0].text`. We then dynamically create new HTML elements (`div` tags for the message bubble) and append them to the DOM chat container.

### 5. Core Functions Used
- `sendMessage()`: Captures user input, updates the UI, and initiates the API call.
- `appendMessage(text, sender)`: Creates DOM elements to visually display the message.
- `showTypingIndicator()` / `removeTypingIndicator()`: Toggles the CSS-based loading animation.
- `fetchGeminiResponse(prompt)`: Async function that handles the network `fetch` call to Google servers.

### 6. Event Handling Workflow
We listen for the `click` event on the Send button and the `keypress` event (specifically the "Enter" key) on the text input field. Once triggered, the default synchronous execution stops to `await` the API call. Concurrently, the user sees a non-blocking CSS typing indicator.

### 7. Error Handling Implementation
The API call is wrapped in a `try...catch` block. If the `fetch` fails (due to invalid API key, network error, or server downtime), the `catch` block intercepts the error. It then calls `appendMessage(..., 'error')`, displaying a descriptive error in a red-tinted bubble to the user instead of silently failing.

### 8. Complete Application Lifecycle
1. App loads and checks `localStorage` for a saved API key.
2. User types a message and submits it.
3. Message is appended to the DOM and the `chatHistory` array (maintaining conversation context).
4. A typing indicator animation is shown.
5. The `fetch` API sends the `chatHistory` payload to Gemini.
6. The JSON response is parsed and validated.
7. The typing indicator is removed, and the AI's response is appended to the DOM.
