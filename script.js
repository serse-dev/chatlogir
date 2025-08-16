const chat = [];

function renderChat() {
  const container = document.getElementById("chat");
  container.innerHTML = chat.map(msg => `<div class="message">${msg}</div>`).join('');
}

function handleCommand() {
  const command = document.getElementById("command").value;
  const text = document.getElementById("inputText").value.trim();
  if (!text) return;

  const tokens = text.split(' ');
  switch (command) {
    case 'Chat':
      chat.push(tokens[0]);
      break;
    case 'Delete':
      const idxDel = chat.indexOf(tokens[0]);
      if (idxDel !== -1) chat.splice(idxDel, 1);
      break;
    case 'Edit':
      const idxEdit = chat.indexOf(tokens[0]);
      if (idxEdit !== -1 && tokens[1]) chat[idxEdit] = tokens[1];
      break;
    case 'Pin':
      const idxPin = chat.indexOf(tokens[0]);
      if (idxPin !== -1) {
        const pinned = chat.splice(idxPin, 1)[0];
        chat.push(pinned);
      }
      break;
    case 'Spam':
      chat.push(...tokens);
      break;
  }

  document.getElementById("inputText").value = '';
  renderChat();
}

function resetChat() {
  chat.length = 0;
  renderChat();
}

renderChat(); // Initialize empty chat