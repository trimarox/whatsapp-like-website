// Sample data
const chats = [
    {
        id: 1,
        name: 'Alice Johnson',
        avatar: 'A',
        status: 'online',
        messages: [
            { id: 1, text: 'Hey, how are you?', sent: false, time: '10:30' },
            { id: 2, text: 'I\'m doing great! You?', sent: true, time: '10:31' },
            { id: 3, text: 'All good here too!', sent: false, time: '10:32' }
        ]
    },
    {
        id: 2,
        name: 'Bob Smith',
        avatar: 'B',
        status: 'online',
        messages: [
            { id: 1, text: 'Did you see the meeting?', sent: false, time: '09:15' },
            { id: 2, text: 'Yes, I did!', sent: true, time: '09:16' }
        ]
    },
    {
        id: 3,
        name: 'Carol White',
        avatar: 'C',
        status: 'offline',
        messages: [
            { id: 1, text: 'Hello!', sent: false, time: 'yesterday' }
        ]
    },
    {
        id: 4,
        name: 'David Brown',
        avatar: 'D',
        status: 'online',
        messages: [
            { id: 1, text: 'Let\'s catch up soon', sent: false, time: '2 days ago' }
        ]
    }
];

let currentChatId = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderChatList();
    
    document.getElementById('sendBtn').addEventListener('click', sendMessage);
    document.getElementById('messageInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    document.getElementById('searchInput').addEventListener('input', filterChats);
});

// Render chat list
function renderChatList() {
    const chatList = document.getElementById('chatList');
    chatList.innerHTML = '';
    
    chats.forEach(chat => {
        const lastMessage = chat.messages[chat.messages.length - 1];
        const chatItem = document.createElement('div');
        chatItem.className = `chat-item ${currentChatId === chat.id ? 'active' : ''}`;
        chatItem.innerHTML = `
            <div class="chat-avatar">${chat.avatar}</div>
            <div class="chat-info">
                <div class="chat-name">${chat.name}</div>
                <div class="chat-preview">${lastMessage.text}</div>
            </div>
            <div class="chat-time">10:30</div>
        `;
        chatItem.addEventListener('click', () => selectChat(chat.id));
        chatList.appendChild(chatItem);
    });
}

// Select chat
function selectChat(chatId) {
    currentChatId = chatId;
    renderChatList();
    renderMessages();
    updateChatHeader();
}

// Render messages
function renderMessages() {
    const messagesDiv = document.getElementById('messages');
    messagesDiv.innerHTML = '';
    
    const chat = chats.find(c => c.id === currentChatId);
    if (!chat) return;
    
    chat.messages.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${msg.sent ? 'sent' : 'received'}`;
        messageDiv.innerHTML = `
            <div>
                <div class="message-bubble">${escapeHtml(msg.text)}</div>
                <div class="message-time">${msg.time}</div>
            </div>
        `;
        messagesDiv.appendChild(messageDiv);
    });
    
    // Scroll to bottom
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Update chat header
function updateChatHeader() {
    const chat = chats.find(c => c.id === currentChatId);
    if (!chat) return;
    
    document.getElementById('chatName').textContent = chat.name;
    document.getElementById('chatStatus').textContent = chat.status;
}

// Send message
function sendMessage() {
    if (!currentChatId) return;
    
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    const chat = chats.find(c => c.id === currentChatId);
    chat.messages.push({
        id: chat.messages.length + 1,
        text: text,
        sent: true,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    });
    
    input.value = '';
    renderMessages();
}

// Filter chats
function filterChats() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const chatItems = document.querySelectorAll('.chat-item');
    
    chatItems.forEach((item, index) => {
        const chat = chats[index];
        const matches = chat.name.toLowerCase().includes(searchInput);
        item.style.display = matches ? '' : 'none';
    });
}

// Escape HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}