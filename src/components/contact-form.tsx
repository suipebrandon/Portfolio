"use client";

import { useState, type FormEvent } from "react";
import { mailLink, whatsappLink } from "@/data/site";
import { Icon } from "./icons";

const topics = [
  "Website or web app",
  "Mobile app",
  "AI or automation",
  "Training",
  "Something else",
];

const replies = {
  WhatsApp: { label: "Your WhatsApp number", type: "tel", autoComplete: "tel" },
  Email: { label: "Your email address", type: "email", autoComplete: "email" },
  "Phone call": { label: "Your phone number", type: "tel", autoComplete: "tel" },
} as const;
type Reply = keyof typeof replies;

function Choices<T extends string>({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: readonly T[];
  value: T;
  onChange: (option: T) => void;
}) {
  return (
    <div role="group" aria-label={title}>
      <span className="label">{title}</span>
      <div className="choices">
        {options.map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={option === value}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * There is no server behind this form. It writes the message and opens it in the
 * visitor's WhatsApp, or in their email app when they ask for an email reply.
 */
export function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);
  const [reply, setReply] = useState<Reply>("WhatsApp");
  const [sent, setSent] = useState<{ app: string; href: string } | null>(null);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = [
      `Hello Brandon, I'm ${data.get("name")}.`,
      `I'd like to talk about: ${topic}`,
      String(data.get("message")),
      `Please reply by ${reply === "Phone call" ? "phone call" : reply}: ${data.get("contact")}`,
    ].join("\n\n");

    if (reply === "Email") {
      const href = mailLink(`${topic}: message from ${data.get("name")}`, text);
      setSent({ app: "your email app", href });
      location.href = href;
    } else {
      const href = whatsappLink(text);
      setSent({ app: "WhatsApp", href });
      window.open(href, "_blank", "noopener");
    }
  };

  const contact = replies[reply];

  return (
    <form onSubmit={send}>
      <Choices title="Let’s work together" options={topics} value={topic} onChange={setTopic} />
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={80} />
      </label>
      <label>
        Tell me about it
        <textarea name="message" rows={4} required maxLength={1500} />
      </label>
      <Choices
        title="How should I reply?"
        options={Object.keys(replies) as Reply[]}
        value={reply}
        onChange={setReply}
      />
      <label>
        {contact.label}
        <input
          key={contact.type}
          name="contact"
          type={contact.type}
          autoComplete={contact.autoComplete}
          required
          maxLength={120}
        />
      </label>
      <button className="btn">
        Send message
        <Icon name="arrow" />
      </button>
      <p className="form-status muted" role="status">
        {sent && (
          <>
            Your message is ready in {sent.app}. Press send there to finish.{" "}
            <a href={sent.href} target="_blank" rel="noopener">
              Open it again
            </a>
          </>
        )}
      </p>
    </form>
  );
}
