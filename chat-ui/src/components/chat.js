import { useState, useRef, useEffect } from "react";
import "./chat.css";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  // Auto scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (input.trim() === "") return;

    const userText = input;

    const userMessage = {
      text: userText,
      sender: "me",
    };

    // Add user message
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Bot reply after 1 sec
    setTimeout(() => {
      let botReply = "";
      const text = userText.toLowerCase();

      if (text.includes("hi") || text.includes("hello")) {
        botReply = "Hello 👋";
      } 
      else if (text.includes("how are you")) {
        botReply = "I'm fine 😊";
      } 
      else if (text.includes("i am")) {
        const name = userText.split(/i am/i)[1]?.trim();
        botReply = name
          ? `Nice to meet you, ${name} 😊`
          : "Nice to meet you 😊";
      } 
      else if (text.includes("bye")) {
        botReply = "Goodbye 👋";
      } 
      else {
        // fallback reply
        botReply = `You said: "${userText}" 👍`;
      }

      setMessages((prev) => [
        ...prev,
        { text: botReply, sender: "bot" },
      ]);
    }, 1000);
  };

  return (
    <div className="chat-container">
      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === "me" ? "right" : "left"}`}
          >
            {msg.text}
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>

      <div className="input-box">
        <input
          type="text"
          value={input}
          placeholder="Type message..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chat;



// import { useState, useRef, useEffect } from "react";
// import "./chat.css";

// function Chat() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const chatEndRef = useRef(null);

//   // Auto scroll to bottom
//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const sendMessage = () => {
//     if (input.trim() === "") return;

//     const userMessage = {
//       text: input,
//       sender: "me",
//     };

//     // Add user message
//     setMessages((prev) => [...prev, userMessage]);
//     setInput("");

//     // Dummy bot reply after 1 sec
//     setTimeout(() => {
//       setMessages((prev) => [
//         ...prev,
//         { text: "Hello 👋", sender: "bot" },
//       ]);
//     }, 1000);
//   };

//   return (
//     <div className="chat-container">
//       <div className="chat-box">
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`message ${msg.sender === "me" ? "right" : "left"}`}
//           >
//             {msg.text}
//           </div>
//         ))}
//         <div ref={chatEndRef}></div>
//       </div>

//       <div className="input-box">
//         <input
//           type="text"
//           value={input}
//           placeholder="Type message..."
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//         />
//         <button onClick={sendMessage}>Send</button>
//       </div>
//     </div>
//   );
// }

// export default Chat;
