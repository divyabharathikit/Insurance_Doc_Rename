import React from "react";

import type { ChatMessage } from "./types";

export default function FileUpload(
  { addMessage }: { addMessage: (m: ChatMessage) => void }
) {
  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    console.log("Uploading file:", file.name);

    addMessage({
      text: `📄 ${file.name}`,
      sender: "user"
    });

    addMessage({
      text: "Processing document...",
      sender: "bot"
    });

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        "http://localhost:8000/chat/upload",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

   if (data.type === "error") {
  addMessage({
    text: `❌ ${data.message}`,
    sender: "bot"
  });
  return;
}
else {
        addMessage({
          text: "Here is your renamed file.",
          sender: "bot",
          downloadUrl: `http://localhost:8000${data.download_url}`
        });
      }
    } 
    catch {
      addMessage({
        text: "❌ Backend not reachable.",
        sender: "bot"
      });
    }
  };

  return (
    <div className="chat-input">
      <label className="upload-label">
        Upload PDF
        <input
          type="file"
          accept="application/pdf"
          onChange={handleUpload}
          className="upload-input"
        />
      </label>
    </div>
  );
}
