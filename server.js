let express = require("express")
let mongoose = require("mongoose")
let port = 2004;
let body = require("body-parser")
let cors = require("cors")
let bcrypt = require("bcrypt")
let app = express()

app.use(body.json())
app.use(cors())

mongoose.connect("mongodb+srv://sanjai:root@cluster0.jigrspd.mongodb.net/?appName=Cluster0").then(()=>{
    console.log("DB Connected")
})

let login = mongoose.model("login",{
    Name:String,
    Email:String,
    Password:String,
    Age:{default:20,type:Number}
})

// POST Method
app.post("/log",async(req,res)=>{
    
    let {Name,Email,Password,Age}=req.body

    let hash = await bcrypt.hash(Password,10)

    let data = new login({Name,Email,Password:hash,Age})
    await data.save()
    res.json({msg:"data submitted",data,hash})
})

// GET Method
app.get("/gets",async(req,res)=>{
    let data = await login.find()
    res.json({msg:"data getted",data})
})

// PUT Method
app.put("/puts/:id",async(req,res)=>{
    let {id} = req.params
    let data = await login.findByIdAndUpdate(id)
    data.Name=req.body.Name
    await data.save()
    res.json({msg:"data updated successfully",data})
})

//DELETE Method
app.delete("/del/:id",async(req,res)=>{
    let {id}= req.params
    let data = await login.findByIdAndDelete(id)
    res.json({msg:"data deleted succesfully",data})
})

app.listen(port,()=>console.log("server running",port))