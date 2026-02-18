import React from "react";

import { useState } from "react";
import FileUpload from "./FileUpload";
import type { ChatMessage } from "./types";

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      text: "Upload an insurance policy or addon PDF to get it processed.",
      sender: "bot"
    }
  ]);

  const addMessage = (msg: ChatMessage) => {
    setMessages(prev => [...prev, msg]);
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        Insurance Document Assistant
      </div>

      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.sender}`}>
            {m.text}

            {m.downloadUrl && (
              <div>
                <a
                  className="download-btn"
                  href={m.downloadUrl}
                  download
                >
                  ⬇ Download renamed file
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

      <FileUpload addMessage={addMessage} />
    </div>
  );
}
