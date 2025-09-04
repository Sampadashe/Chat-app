let socket;
let username;
let room = "general";
const messageHistory = {}; // Store messages per room

function joinChat() {
  username = document.getElementById("username").value;
  room = document.getElementById("room-select").value;

  if (!username) return alert("Username is required!");

  document.querySelector(".login-container").style.display = "none";
  document.querySelector(".chat-container").style.display = "flex";

  socket = new WebSocket("ws://localhost:3000");

  socket.onopen = () => {
    socket.send(JSON.stringify({ type: "join", username, room }));
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);

    if (data.type === "message") {
      // Save to room history
      if (!messageHistory[data.room]) {
        messageHistory[data.room] = [];
      }
      messageHistory[data.room].push(data);

      // Only display if current room
      if (data.room === room) {
        addMessageToChatBox(data.username, data.text);
      }
    }
  };
}

function sendMessage() {
  const input = document.getElementById("message-input");
  const message = input.value.trim();

  if (message !== "") {
    socket.send(JSON.stringify({ type: "message", text: message, room }));

    // Local echo + store
    const data = { username, text: message, room };

    if (!messageHistory[room]) {
      messageHistory[room] = [];
    }
    messageHistory[room].push(data);

    addMessageToChatBox(username, message);
    input.value = "";
  }
}

// Room switching handler
document.addEventListener("DOMContentLoaded", () => {
  const roomSelect = document.getElementById("room-select");

  roomSelect.addEventListener("change", () => {
    room = roomSelect.value;
    document.getElementById("chat-box").innerHTML = "";

    // Send switch message to server
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ type: "switch", room }));
    }

    // Reload history for selected room
    if (messageHistory[room]) {
      messageHistory[room].forEach(msg =>
        addMessageToChatBox(msg.username, msg.text)
      );
    }
  });
});

// Add message to chat box visually
function addMessageToChatBox(username, text) {
  const chatBox = document.getElementById("chat-box");
  const messageElement = document.createElement("div");
  messageElement.innerHTML = `<strong>${username}</strong>: ${text}`;
  chatBox.appendChild(messageElement);
  chatBox.scrollTop = chatBox.scrollHeight;
}
