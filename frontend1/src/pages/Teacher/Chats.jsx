// import { useState } from "react";

// export default function Chats() {
//   const [messages, setMessages] = useState([
//     { id: 1, sender: "Teacher", text: "Welcome to today's class!", time: "10:00 AM" },
//     { id: 2, sender: "Priya Shah", text: "Good Morning! Ready to learn", time: "10:01 AM" },
//   ]);
//   const [input, setInput] = useState("");

//   const sendMessage = () => {
//     if (!input.trim()) return;
//     setMessages((prev) => [
//       ...prev,
//       { id: prev.length + 1, sender: "Teacher", text: input, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
//     ]);
//     setInput("");
//   };

//   return (
//     <div className="flex flex-col h-full bg-gray-100">
//       <header className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-4 rounded-b-3xl">
//         <h1 className="text-lg font-semibold">Class Chat</h1>
//       </header>

//       <div className="flex-1 overflow-y-auto p-4 space-y-3">
//         {messages.map((msg) => (
//           <div
//             key={msg.id}
//             className={`flex ${msg.sender === "Teacher" ? "justify-start" : "justify-end"}`}
//           >
//             <div className={`px-4 py-2 rounded-2xl max-w-xs break-words ${
//               msg.sender === "Teacher"
//                 ? "bg-gray-200 text-gray-800 rounded-tl-none"
//                 : "bg-indigo-500 text-white rounded-tr-none"
//             }`}>
//               <p className="text-sm">{msg.text}</p>
//               <span className="text-xs opacity-70 block mt-1 text-right">{msg.time}</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Input */}
//       <div className="p-3 bg-white flex items-center gap-3 border-t">
//         <input
//           type="text"
//           placeholder="Type a message..."
//           className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//         />
//         <button
//           onClick={sendMessage}
//           className="bg-indigo-500 text-white px-4 py-2 rounded-full hover:bg-indigo-600 transition"
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   );
// }
