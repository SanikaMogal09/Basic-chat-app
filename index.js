// 1.Import packages
import express from 'express';
import http from 'http'
import { Server } from 'socket.io';

// 2.Create instances and make Server
const app = express()
const server = http.createServer(app)
const io = new Server(server)

// 3.Serve statsic files
app.use(express.static('public'))

// 4.Create connection
io.on('connection',(socket)=>{
    console.log('User Connected Successfully ✅')

    socket.on('chat message',(msg)=>{
    io.emit("chat message",msg);
    })

    socket.on('disconnect',()=>{
    console.log("User Disconnected ❌")
    })
})


// 5.Run the server
server.listen(3000,()=>console.log('Listening on : 3000'))