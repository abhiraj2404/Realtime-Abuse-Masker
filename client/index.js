const connectButton = document.getElementById("connectButton");
const inputBox = document.getElementById("inputBox");
const nameInput = document.getElementById("nameInput");
const messageBox = document.getElementById("messageBox");

let socket;
connectButton.addEventListener("click", () => {
    const name = nameInput.value;
    console.log(name);
    if(!name) return alert("Name is required");
    if(socket) return;   // socket connection already exists

    socket = io("http://localhost:3000");

    const messageInput = document.createElement("input");
    messageInput.id = "messageInput";
    messageInput.placeholder = "Enter your message"
    const sendButton = document.createElement("button");
    sendButton.textContent="Send";
    sendButton.id = "sendButton";

    inputBox.append(messageInput);
    inputBox.append(sendButton);

    socket.on("connect", () => {
        console.log("Connected to server successfully");
    })

    socket.on("receive_message", (senderName, message) => {
        console.log("receive_message=", senderName, message);
        const msg = document.createElement("p");
        msg.innerText = senderName + ": " + message;
        messageBox.appendChild(msg);
    })

    sendButton.addEventListener("click", () => {
        const message = messageInput.value;
        console.log("send_message=", message);
        socket.emit("send_message", name, message);
        messageInput.value = "";
    })
})


