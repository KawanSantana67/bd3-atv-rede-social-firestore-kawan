const socket = io();

const postsContainer = document.querySelector('.posts_container');

const form = document.querySelector('#frm_post');

function renderPost(message) {

    const postDiv = document.createElement('div');

    postDiv.classList.add('post_container');

    postDiv.innerHTML = `
        <span>${message.titulo}</span>
        <p>${message.post}</p>
    `;

    postsContainer.appendChild(postDiv);
}

socket.on('previousMessages', (messages) => {

    postsContainer.innerHTML = '';

    messages.forEach(message => {
        renderPost(message);
    });

});

socket.on('receivedMessage', (message) => {
    renderPost(message);
});

form.addEventListener('submit', (event) => {

    event.preventDefault();

    const titulo = document.querySelector('#txt_titulo').value;

    const post = document.querySelector('#txt_post').value;

    const messageObject = {
        titulo,
        post
    };

    socket.emit('sendMessage', messageObject);

    form.reset();

    document.getElementById("myModal").style.display = "none";

});