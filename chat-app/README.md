# 💬 Real-Time Chat Application

A simple and stylish real-time chat app built using HTML, CSS, JavaScript, and WebSockets. Users can join different chat rooms, send and receive messages in real time, and switch between rooms while keeping their message history intact.

---

## 🚀 Features

- ✅ User enters a username to join
- ✅ Choose between multiple chat rooms (#General, #Tech, #Random)
- ✅ Real-time messaging using WebSockets
- ✅ Messages are shown instantly with sender's name
- ✅ Messages stay saved per room when switching rooms
- ✅ Clean and colorful responsive UI

---

## 📁 Project Structure

chat-app/
├── client/
│ ├── index.html # Frontend UI
│ ├── style.css # CSS styling
│ └── script.js # WebSocket and logic
├── server/
│ └── server.js # WebSocket server (Node.js)
├── README.md # You're reading it!

---

## 🛠️ How to Run the Project

### 1. Install Node.js

Make sure you have [Node.js](https://nodejs.org/) installed.

### 2. Start the WebSocket Server

```bash
cd server
npm init -y
npm install ws
node server.js

You'll see:
✅ WebSocket server is running at ws://localhost:3000

3. Open the Chat UI:

1.Go to the client folder
2.Open index.html in your browser (just double-click)
3.Enter a username and choose a room
4.Start chatting!
5.Open it in another tab with a different name to simulate another user

🧑‍💻 Technologies Used:

1.HTML, CSS, JavaScript
2.Node.js
3.WebSocket (ws package)