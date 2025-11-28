// conversas de exemplo
const chats = [
    {
        id: 1,
        nome: "Secretaria Acadêmica",
        ultimo: "Por favor, comparecer com os documentos solicitados.",
        hora: "09:20",
        tag: "Nova",
        mensagens: [
            { lado: "left", texto: "Olá! Identificamos que há documentação pendente no seu cadastro.", hora: "09:00" },
            { lado: "left", texto: "Precisamos do comprovante de residência atualizado e uma foto 3x4 recente.", hora: "09:10" },
            { lado: "left", texto: "Por favor, comparecer com os documentos solicitados.", hora: "09:20" },
            { lado: "right", texto: "Quais documentos estão faltando?", hora: "09:05" }
        ]
    },
    {
        id: 2,
        nome: "Coordenação",
        ultimo: "Reunião de pais marcada para dia 15/11.",
        hora: "03/11",
        tag: "",
        mensagens: [
            { lado: "left", texto: "Reunião de pais marcada para dia 15/11.", hora: "03/11" }
        ]
    }
];

const chatListEl = document.getElementById("chatList");
const chatMessagesEl = document.getElementById("chatMessages");
const searchInput = document.getElementById("searchInput");

// renderizar lista de conversas
function loadChatList(filtro = "") {
    chatListEl.innerHTML = "";

    chats
        .filter(c => c.nome.toLowerCase().includes(filtro.toLowerCase()))
        .forEach(chat => {
            const item = document.createElement("div");
            item.classList.add("chat-item");
            item.onclick = () => openChat(chat.id);

            item.innerHTML = `
                <div class="top-line">
                    <strong>${chat.nome}</strong>
                    <small>${chat.hora}</small>
                </div>
                <p>${chat.ultimo}</p>
                ${chat.tag ? `<span class="badge">${chat.tag}</span>` : ""}
            `;

            chatListEl.appendChild(item);
        });
}

loadChatList();

// abrir um chat
function openChat(id) {
    const chat = chats.find(c => c.id === id);
    chatMessagesEl.innerHTML = "";

    chat.mensagens.forEach(msg => {
        const div = document.createElement("div");
        div.classList.add("msg");
        if (msg.lado === "right") div.classList.add("right");

        div.innerHTML = `${msg.texto}<br><small>${msg.hora}</small>`;
        chatMessagesEl.appendChild(div);
    });
}

// busca
searchInput.addEventListener("input", () => {
    loadChatList(searchInput.value);
});
