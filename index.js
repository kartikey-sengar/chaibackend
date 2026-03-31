import express from 'express';
import 'dotenv/config';
const app=express();

const port=3000;
app.get('/',(req,res)=>{
    res.send("Hello world");
})
app.get('/home',(req,res)=>{
    res.send("kartikeydotcom")
})
app.get('/login',(req,res)=>{
    res.send('<h1>Please login at chai aur code</h1>')
})

app.listen(process.env.PORT,()=>{
    console.log(`Example app listening on port ${port}`);
});