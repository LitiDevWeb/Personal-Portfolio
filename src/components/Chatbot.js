import React, { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icons";
import { usePortfolio } from "../context/PortfolioContext";
import {
  chatCopy,
  chatSuggestions,
  findIntent,
  getIntent,
} from "../data/chatbot";
import { generateCV } from "../utils/generateCV";
import "./Chatbot.css";

const REPLY_DELAY = 750;

export default function Chatbot() {
  const { t, lang } = usePortfolio();
  const copy = t.chat;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const logRef = useRef(null);
  const timerRef = useRef(null);
  const idRef = useRef(0);

  const stopTyping = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setTyping(false);
  }, []);

  // Changement de langue : on repart d'une conversation propre.
  useEffect(() => {
    stopTyping();
    setMessages([]);
    setInput("");
  }, [lang, stopTyping]);

  // Message d'accueil à la première ouverture (et après un changement de langue).
  useEffect(() => {
    if (!open) return undefined;
    setMessages((current) =>
      current.length
        ? current
        : [
            {
              id: (idRef.current += 1),
              from: "bot",
              text: chatCopy[lang].greeting,
            },
          ]
    );
    const focusTimer = window.setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 140);
    return () => window.clearTimeout(focusTimer);
  }, [open, lang]);

  // On garde la dernière réponse visible.
  useEffect(() => {
    const node = logRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const close = useCallback(() => {
    setOpen(false);
    if (launcherRef.current) launcherRef.current.focus();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  const ask = (raw, forcedId) => {
    const text = raw.trim();
    if (!text) return;

    const intent = forcedId ? getIntent(forcedId) : findIntent(text);
    const answer = intent ? intent.answer[lang] : chatCopy[lang].fallback;
    const action = intent ? intent.action : null;

    setMessages((current) => [
      ...current,
      { id: (idRef.current += 1), from: "user", text },
    ]);
    setInput("");
    setTyping(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((current) => [
        ...current,
        { id: (idRef.current += 1), from: "bot", text: answer, action },
      ]);
    }, REPLY_DELAY);
  };

  const reset = () => {
    stopTyping();
    setInput("");
    setMessages([
      {
        id: (idRef.current += 1),
        from: "bot",
        text: chatCopy[lang].greeting,
      },
    ]);
    if (inputRef.current) inputRef.current.focus();
  };

  const goToContact = () => {
    close();
    window.setTimeout(() => {
      const node = document.getElementById("contact");
      if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <div className="chat">
      {open ? (
        <section
          id="chat-panel"
          className="chat__panel"
          role="dialog"
          aria-label={copy.title}
        >
          <header className="chat__head">
            <span className="chat__avatar" aria-hidden="true">
              <Icon name="sparkles" size={18} />
            </span>
            <span className="chat__identity">
              <strong>{copy.title}</strong>
              <small>
                <span className="chat__status" aria-hidden="true" />
                {copy.status}
              </small>
            </span>
            <button
              type="button"
              className="chat__icon"
              onClick={reset}
              aria-label={copy.reset}
              title={copy.reset}
            >
              <Icon name="refresh" size={16} />
            </button>
            <button
              type="button"
              className="chat__icon"
              onClick={close}
              aria-label={copy.close}
              title={copy.close}
            >
              <Icon name="close" size={16} />
            </button>
          </header>

          <div className="chat__log" ref={logRef} aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chat__msg chat__msg--${message.from}`}
              >
                {message.from === "bot" ? (
                  <span className="chat__mini" aria-hidden="true">
                    <Icon name="sparkles" size={12} />
                  </span>
                ) : null}
                <div className="chat__bubble">
                  <p>{message.text}</p>
                  {message.action === "cv" ? (
                    <button
                      type="button"
                      className="chat__action"
                      onClick={() => generateCV(lang)}
                    >
                      <Icon name="download" size={14} />
                      {t.actions.cv}
                    </button>
                  ) : null}
                  {message.action === "contact" ? (
                    <button
                      type="button"
                      className="chat__action"
                      onClick={goToContact}
                    >
                      <Icon name="mail" size={14} />
                      {copy.actionContact}
                    </button>
                  ) : null}
                </div>
              </div>
            ))}

            {typing ? (
              <div className="chat__msg chat__msg--bot">
                <span className="chat__mini" aria-hidden="true">
                  <Icon name="sparkles" size={12} />
                </span>
                <div
                  className="chat__bubble chat__bubble--typing"
                  role="status"
                  aria-label={copy.typing}
                >
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            ) : null}
          </div>

          {messages.length <= 1 ? (
            <div className="chat__suggestions">
              {chatSuggestions.map((suggestion) => (
                <button
                  key={suggestion.id}
                  type="button"
                  className="chat__chip"
                  onClick={() => ask(suggestion.label[lang], suggestion.id)}
                >
                  {suggestion.label[lang]}
                </button>
              ))}
            </div>
          ) : null}

          <form
            className="chat__form"
            onSubmit={(event) => {
              event.preventDefault();
              ask(input);
            }}
          >
            <input
              ref={inputRef}
              className="chat__input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={copy.placeholder}
              aria-label={copy.placeholder}
              autoComplete="off"
            />
            <button
              type="submit"
              className="chat__send"
              aria-label={copy.send}
              title={copy.send}
              disabled={!input.trim()}
            >
              <Icon name="send" size={16} />
            </button>
          </form>
          <p className="chat__note">{copy.note}</p>
        </section>
      ) : null}

      <button
        type="button"
        ref={launcherRef}
        className={`chat__launcher ${open ? "is-open" : ""}`}
        onClick={() => (open ? close() : setOpen(true))}
        aria-label={open ? copy.close : copy.open}
        aria-expanded={open}
        aria-controls={open ? "chat-panel" : undefined}
        title={open ? copy.close : copy.open}
      >
        <Icon name={open ? "close" : "message"} size={22} />
        {open ? null : <span className="chat__ping" aria-hidden="true" />}
      </button>
    </div>
  );
}
