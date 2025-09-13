import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
const app = express();

// on this post route user can signup 
app.post("/api/v1/signup",(req,res) =>{

})

// on this post route user came with the login details and recieves the jwt token 
app.post("/api/v1/signin",(req,res) =>{
    
})


// on this route user can post/add new contents and user need to send the playload which have details of content
app.post("/api/v1/content",(req,res) =>{
    
})


// this is a get content route for getting all the content of a user
app.get("/api/v1/content",(req,res) =>{
    
})


// on this route the user can allow the app to share his content to other users by providing the sharable link
app.post("/api/v1/brain/share",(req,res) =>{
    
})


//on this route the other user came with the sharable link and with that link he can see the content of other user
app.post("/api/v1/signup",(req,res) =>{
    
})