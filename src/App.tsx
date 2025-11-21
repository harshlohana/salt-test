import { useState, useEffect } from "react";
import {
  Button,
  Card,
  Text,
  StackLayout,
  FlexLayout,
  FlowLayout,
} from "@salt-ds/core";
import { SendIcon } from "@salt-ds/icons";
import "./App.css";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  // Apply theme to body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  const prompts = [
    "Build Sandbox?",
    "Edit Configuration?",
    "Health Checks?",
    "Discard?",
    "List all sandboxes?",
    "Deploy to Cloud?",
  ];

  // Typing effect
  useEffect(() => {
    let charIndex = 0;
    let typingTimeout: ReturnType<typeof setTimeout>;
    let pauseTimeout: ReturnType<typeof setTimeout>;

    const typeText = () => {
      const currentPrompt = prompts[currentPromptIndex];

      if (charIndex < currentPrompt.length) {
        setDisplayedText(currentPrompt.substring(0, charIndex + 1));
        charIndex++;
        typingTimeout = setTimeout(typeText, 100);
      } else {
        // Pause before switching to next prompt
        pauseTimeout = setTimeout(() => {
          charIndex = 0;
          setDisplayedText("");
          setCurrentPromptIndex((prev) => (prev + 1) % prompts.length);
        }, 2000);
      }
    };

    typeText();

    return () => {
      clearTimeout(typingTimeout);
      clearTimeout(pauseTimeout);
    };
  }, [currentPromptIndex]);
  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: input,
    };

    setMessages([...messages, userMessage]);
    setInput("");

    // Simulate assistant response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: Date.now(),
        role: "assistant",
        content:
          "This is a simulated response from the AI assistant. In a real application, this would connect to an AI API.",
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={`app-container ${isDarkMode ? "dark-mode" : ""}`}>
      <StackLayout className="chat-container" gap={0}>
        {/* Header */}
        <FlexLayout
          className="chat-header"
          align="center"
          justify="space-between"
        >
          <FlexLayout align="center" gap={2}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{ opacity: 0.8 }}
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5.5-2.5l7.51-3.49L17.5 6.5 9.99 9.99 6.5 17.5zm5.5-6.6c.61 0 1.1.49 1.1 1.1s-.49 1.1-1.1 1.1-1.1-.49-1.1-1.1.49-1.1 1.1-1.1z" />
            </svg>
            <Text
              styleAs="h2"
              style={{ color: isDarkMode ? "#e0e0e0" : "inherit" }}
            >
              LRI Lab Assistant
            </Text>
          </FlexLayout>

          <FlexLayout align="center" gap={2}>
            <button
              className="icon-button"
              onClick={() => setIsDarkMode(!isDarkMode)}
              title={
                isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"
              }
            >
              {isDarkMode ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M9 2c-1.05 0-2.05.16-3 .46 4.06 1.27 7 5.06 7 9.54 0 4.48-2.94 8.27-7 9.54.95.3 1.95.46 3 .46 5.52 0 10-4.48 10-10S14.52 2 9 2z" />
                </svg>
              )}
            </button>

            <button className="icon-button profile-button" title="Profile">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
              </svg>
            </button>
          </FlexLayout>
        </FlexLayout>

        {/* Messages Area */}
        <div className="messages-area">
          {messages.length === 0 ? (
            <div className="welcome-screen">
              <div className="welcome-content">
                <Text className="greeting">Hello, User</Text>
                <div className="welcome-title">
                  What do you want to do today?{" "}
                  <span className="animated-prompt">
                    {displayedText}
                    <span className="cursor">|</span>
                  </span>
                </div>
              </div>

              <div className="main-input-section">
                <Card className="main-input-card">
                  <div className="input-with-button">
                    <textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="A sandbox environment with Node.js, PostgreSQL, and Redis..."
                      className="main-input"
                      rows={3}
                    />
                    <Button
                      onClick={handleSend}
                      disabled={!input.trim()}
                      variant="cta"
                      className="main-send-button"
                    >
                      <SendIcon />
                    </Button>
                  </div>
                  <div className="quick-prompts">
                    <button
                      className="prompt-chip"
                      onClick={() =>
                        setInput("Set up Node.js development environment")
                      }
                    >
                      💻 Node.js Dev
                    </button>
                    <button
                      className="prompt-chip"
                      onClick={() => setInput("Configure Docker containers")}
                    >
                      🐳 Docker
                    </button>
                    <button
                      className="prompt-chip"
                      onClick={() => setInput("Initialize database schema")}
                    >
                      🗄️ Database
                    </button>
                    <button
                      className="prompt-chip"
                      onClick={() => setInput("Deploy to cloud sandbox")}
                    >
                      ☁️ Cloud
                    </button>
                  </div>
                </Card>
              </div>

              <div className="templates-section">
                <Text className="section-label">Start with a template</Text>
                <FlowLayout gap={2} className="template-cards">
                  <Card
                    className="template-card"
                    onClick={() =>
                      setInput("Set up a full-stack MERN environment")
                    }
                  >
                    <div className="template-icon">🔧</div>
                    <Text className="template-title">Full Stack</Text>
                  </Card>
                  <Card
                    className="template-card"
                    onClick={() =>
                      setInput("Configure microservices architecture")
                    }
                  >
                    <div className="template-icon">⚙️</div>
                    <Text className="template-title">Microservices</Text>
                  </Card>
                  <Card
                    className="template-card"
                    onClick={() => setInput("Set up CI/CD pipeline")}
                  >
                    <div className="template-icon">🚀</div>
                    <Text className="template-title">CI/CD</Text>
                  </Card>
                  <Card
                    className="template-card"
                    onClick={() => setInput("Create testing environment")}
                  >
                    <div className="template-icon">🧪</div>
                    <Text className="template-title">Testing Env</Text>
                  </Card>
                </FlowLayout>
              </div>
            </div>
          ) : (
            <div className="messages-list">
              {messages.map((message) => (
                <div key={message.id} className={`message ${message.role}`}>
                  <Card className="message-card">
                    <div className="message-header">
                      {message.role === "user" ? "You" : "LRI Lab Assistant"}
                    </div>
                    <div className="message-content">{message.content}</div>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Input Area */}
        {messages.length > 0 && (
          <div className="input-area">
            <FlexLayout gap={2} align="start">
              <div className="input-wrapper">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Describe what you need..."
                  className="chat-input"
                  rows={1}
                />
              </div>
              <Button
                onClick={handleSend}
                disabled={!input.trim()}
                variant="cta"
                className="send-button"
              >
                <SendIcon />
              </Button>
            </FlexLayout>
          </div>
        )}
      </StackLayout>
    </div>
  );
}

export default App;
