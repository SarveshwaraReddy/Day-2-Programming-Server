const express = require("express")
const app = express() //  created server instance

app.get('/',(req,res)=>{
    res.send("Hello World")
})
app.get('/abc',(req,res)=>{
    res.send("acibeksvbhikswbnvoln")
})
app.get('/home',(req,res)=>{
    res.send("asdfghjkhjcqekck")
})

app.listen(3000) // started server