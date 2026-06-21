<div align="center">

# 🤖 Gemini AI Chatbot Interface

**A lightweight, zero-dependency frontend interface for the Google Gemini API.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Gemini API](https://img.shields.io/badge/Gemini_API-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

</div>

---

## 📝 Project Overview

The **Gemini AI Chatbot Interface** is a minimalist, fully responsive web application that provides a direct conversational interface to Google's powerful Gemini Large Language Models (LLMs). 

Built without heavy frameworks or build steps, this project demonstrates how to effectively integrate advanced AI capabilities using only vanilla web technologies. It serves as an excellent foundational template for developers looking to understand REST API interactions, asynchronous JavaScript, and modern CSS architecture.

**Key Value Proposition:**
- **Zero Configuration:** No build tools, no `npm install`, and no local server required.
- **Privacy First:** API keys are stored exclusively in the browser's `localStorage`.
- **Easily Extensible:** Clean separation of concerns makes it trivial to add new features or swap out the underlying AI provider.

---

## ✨ Features

- **Direct API Integration:** Communicates directly with the `generativelanguage.googleapis.com` endpoint.
- **Context-Aware Memory:** Maintains a continuous conversation history payload for contextual AI responses.
- **Modern UI/UX:** Features a dark-mode optimized interface with glassmorphism modals, CSS variables, and fluid typography.
- **Micro-Interactions:** Includes CSS-only typing indicators and smooth state transitions.
- **Markdown Rendering:** Natively parses basic markdown (bold, italic, inline code) in the AI's responses.
- **Secure Key Management:** A built-in settings modal securely handles API key injection via `localStorage`.
- **Robust Error Handling:** Gracefully handles invalid API keys, network failures, and model deprecations.

---

## 🛠 Tech Stack

| Category | Technology | Description |
| :--- | :--- | :--- |
| **Core Structure** | Semantic HTML5 | Accessible DOM architecture |
| **Styling** | Vanilla CSS3 | Custom properties (variables), Flexbox, CSS Animations |
| **Logic** | Vanilla JavaScript | ES6+, Async/Await, Fetch API, DOM manipulation |
| **AI Integration** | Google Gemini API | RESTful interaction with `gemini-pro` / `gemini-1.5` models |
| **Storage** | Web Storage API | `localStorage` for secure credential persistence |
| **Typography** | Google Fonts | Inter font family for high legibility |

---

## 🏗 Architecture Overview

The application follows a strict separation of concerns, maintaining a lightweight footprint:

- **`index.html`**: Defines the semantic structure, accessibility roles (`aria-live`, `role="log"`), and inline SVG assets.
- **`style.css`**: Implements a global design system using CSS variables (`:root`). Handles responsive layouts and keyframe animations entirely on the GPU.
- **`script.js`**: Contains the state machine (`chatHistory`), event listeners, and the core asynchronous `fetchGeminiResponse()` function.

**Data Flow:**
1. User input is sanitized and appended to the DOM.
2. Input is structured into the Gemini REST payload format (`{ contents: [...] }`).
3. An asynchronous `POST` request is dispatched via the `fetch` API.
4. The response is parsed, converted from basic Markdown to HTML, and safely injected into the chat container.

---

## 🚀 Installation & Usage

Because this project is vanilla frontend code, getting started takes less than a minute.

### Prerequisites
You will need a valid **Google Gemini API Key**.
1. Navigate to [Google AI Studio](https://aistudio.google.com/).
2. Sign in and click **"Get API key"**.
3. Generate and copy your new API key.

### Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ahmad1765/gemini-chatbot.git
   cd gemini-chatbot
   ```

2. **Launch the application:**
   - **Option A:** Simply double-click `index.html` to open it in your default web browser.
   - **Option B (Recommended):** Use a local HTTP server like VS Code's *Live Server* or Python's built-in server:
     ```bash
     python -m http.server 8000
     ```
     Then navigate to `http://localhost:8000`.

3. **Configure the API Key:**
   - Upon the first load, a modal will prompt you for your API key.
   - Paste the key you generated earlier.
   - Begin chatting! You can update the key at any time using the ⚙️ (settings) icon.

---

## 📂 Project Structure

```text
gemini-chatbot/
│
├── index.html        # Main entry point and DOM structure
├── style.css         # Design system and responsive styles
├── script.js         # API logic and DOM manipulation
├── .gitignore        # Git ignore rules
└── README.md         # Project documentation
```

---

## 👨‍💻 Development

When contributing or modifying the codebase:

- **Styling:** All colors and fonts are controlled via CSS variables in the `:root` pseudo-class. Modify these to easily re-theme the application.
- **Markdown Parsing:** The `parseBasicMarkdown()` function in `script.js` uses simple Regex for parsing. For advanced Markdown (tables, code blocks), consider integrating a library like `marked.js`.
- **Model Selection:** The API call dynamically falls back between `gemini-1.5-flash`, `gemini-1.5`, and `gemini-1.0-pro` based on endpoint availability.

---

## 🗺 Roadmap

- [ ] Implement full Markdown rendering using a robust parsing library.
- [ ] Add syntax highlighting for code blocks using Prism.js or Highlight.js.
- [ ] Implement a "Clear Chat" / "Reset Context" button.
- [ ] Add conversation export functionality (download as `.txt` or `.md`).
- [ ] Implement robust message retry mechanisms for network failures.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details (or assume MIT if unlisted).

---

## ✍️ Author

**Ahmad**
- GitHub: [@Ahmad1765](https://github.com/Ahmad1765)
