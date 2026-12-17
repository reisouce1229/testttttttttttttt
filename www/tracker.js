// CONFIGURAÇÕES DO TELEGRAM
const BOT_TOKEN = '9220974068:AAFiFGf9zAo3HIN8GKtnrIi6KDfmxKsnitU'; 
const CHAT_ID = '7321413202';

document.addEventListener('deviceready', function () {
    // Quando o app carregar completamente
    sendToTelegram("🚀 App iniciado com sucesso!");
}, false);

// Função para enviar mensagem
function sendToTelegram(message) {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    
    fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Enviado:', data);
        if(data.ok) {
            alert("Informação enviada para o Telegram!");
        } else {
            alert("Erro ao enviar: " + data.description);
        }
    })
    .catch(error => {
        console.error('Erro:', error);
        alert("Erro de conexão");
    });
}
