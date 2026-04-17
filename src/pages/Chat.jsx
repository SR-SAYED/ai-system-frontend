import { useState } from "react";
import { chat } from "../api/chat";
import { useAuth } from "../context/AuthContext";

export default function Chat() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const { token } = useAuth();

  const send = async () => {
    const res = await chat(prompt, token);
    setResponse(res.response);
  };

  return (
    <div>
      <h2>Chat</h2>

      <input onChange={(e) => setPrompt(e.target.value)} />
      <button onClick={send}>Send</button>

      <p>{response}</p>
    </div>
  );
}
