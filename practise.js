const express = requires("express")
const app = express();

app.use(express.json())

app.get("/", (req, res)=>{
    res.send("hello worold")
})

app.post("/", (req, res)=>{
    const {name, password} = req.body
    res.send({name , password})
})

app.listen(3000, ()=>{
    console.log("listenign")
})