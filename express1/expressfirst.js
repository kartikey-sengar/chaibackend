import express from 'expresss'
import helmet from 'helmet'
let app=express()
app.use(helmet())
app.get("home",(req,res)=>{
    res.send("This is the homepage")
})

app.get("conatact",(req,res)=>{
    res.send(`
        <h3>Contact us</h3>
        <input type="text" name='message><br>
        <input type='submit' values='Send'>
        `)
})
app.listen(3000);