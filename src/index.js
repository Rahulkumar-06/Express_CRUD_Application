import express from "express";
import mongoose from "mongoose";
import Users from "./models/users.js";

const app = express();
const PORT = 3000;

mongoose.connect("mongodb://localhost:27017/drama") //This is used for connection establishment to the mongo db  
.then(()=>console.log("MongoDB is Connected Sucessfully..."))// and this is return a promice so we use the then and catch 
.catch((err)=>console.log(err));

app.use(express.json());

app.get("/",(req,res)=>{
    res.json({message : "your in Home page"});
});

app.post("/postuser",async(req,res)=>{
try{
const newuser = new Users(req.body);   //Hear we use the Mongoose and this call back function is a async 
const saveduser = await newuser.save();//the async is use for to get the data from user then seve in to the db
 res.status(201).json({
            message: "User Added Successfully",
            data:  saveduser
        });
    }catch(err){
res.status(500).json({
            message: err.message
        });
}
});

app.get("/getall",async(req,res)=>{ //this a get method, to get all users from database 
    try{
        const finduser = await Users.find();

         res.status(200).json({
            message: "User Fetched Successfully",
            data:  finduser
        });

    }catch(err){
        res.status(500).json({
            message: err.message
        });
    }
});

app.get("/get/:id",async(req,res)=>{// this is find by id from the db to user
    const id = req.params.id;

     try{
        const finduser = await Users.findOne({_id : id});

         res.status(200).json({
            message: "User Fetched Successfully",
            data:  finduser
        });

    }catch(err){
        res.status(500).json({
            message: err.message
        });
    }

});

app.put("/update/:id",async(req,res)=>{ // this find by id and update the user or data
    const id = req.params.id;
    try{
        const user = await Users.findByIdAndUpdate(id,req.body,{new : true});
        res.status(200).json({
            message : "Updated sucessfully",
            data : user
        });
    }catch(err){
        res.status(500).json({message : err.message});
    }

});
app.delete("/delete/:id",async(req,res)=>{
    const id = req.params.id;
    try{
        const deleted = await Users.findByIdAndDelete(id); 
         if (!deleted) {
            return res.status(404).json({
                message: "User not found"
            });}
        res.status(200).json({message : "Deleted sucessfully", data : deleted});

    }catch(err){
        res.status(500).json({message : err.message});
    }
});


app.listen(PORT,()=>{  // this is server starting point were we triger the server like to start or run the server
    console.log(`Server is Listen in ${PORT} Number...`);
});
