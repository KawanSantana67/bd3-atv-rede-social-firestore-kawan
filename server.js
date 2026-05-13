const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const db = require('./firebase');

const app = express();

const server = http.createServer(app);

const io = new Server(server);

app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('index');
});

io.on('connection', async (socket) => {

    console.log('Usuário conectado');

    let posts = [];

    const snapshot = await db.collection('posts').get();

    snapshot.forEach((doc) => {
        posts.push({
            id: doc.id,
            ...doc.data()
        });
    });

    socket.emit('previousMessages', posts);

    socket.on('sendMessage', async (data) => {

        await db.collection('posts').add({
            titulo: data.titulo,
            post: data.post
        });

        io.emit('receivedMessage', data);

    });

});

server.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});