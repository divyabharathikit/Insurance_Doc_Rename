export interface ChatMessage {
  text: string;
  sender: "user" | "bot";
  downloadUrl?: string;
}
