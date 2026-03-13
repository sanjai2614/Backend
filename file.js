let express= require('express')
let mongoose=require('mongoose')
let port=2000
let body=require('body-parser')
let cors=require('cors')
let bcrypt=require('bcrypt')
let app=express()

app.use(body.json())
app.use(cors())

mongoose.connect("mongodb+srv://sanjai:root@cluster0.jigrspd.mongodb.net/?appName=Cluster0").then(()=>{
    console.log("DB Connected")
})

let login = mongoose.model("logins",{
    Name:String,
    Email:String,
    Password:String    
})

app.post("/signup",async(req,res)=>{
    let {Name,Email,Password} = req.body
    let data = await login.findOne({Email})
    if(data){
        res.json({msg:"email already exists try other mail"})
    }else{
        let hashed = await bcrypt.hash(Password,10)
        let coll = new login({Name,Email,Password:hashed})
        await coll.save()
        res.json({msg:"data saved successfully",coll}) 
    }
})


app.post("/login",async(req,res)=>{
    let {Email,Password}=req.body
    let data = await login.findOne({Email})
    if(data){
        let compare = await bcrypt.compare(Password,data.Password)
        if(compare){
            res.json({msg:"login successfully",compare})
        }else{
            res.json({msg:"password Wrong"})
        }
    }else{
        res.json({msg:"Email Not Found"})
    }
})

app.listen(port,()=>{
    console.log("server running",port)
})