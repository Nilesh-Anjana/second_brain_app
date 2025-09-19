import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { userModel } from "./db.js";
import { signupSchema } from "./zod/signup.js";
const app = express();
app.use(express.json());
const JWT_TOKEN = "2432rc3r23r";








// on this post route user can signup 
app.post("/api/v1/signup", async (req, res) => {
  const userData = { username: req.body.username, password: req.body.password };
  const result = signupSchema.safeParse(userData);

  if (!result.success) {
    return res.status(400).json({ message : "enter correct format of username and password !" });
  }

  try {
    await userModel.create(result.data);
    res.json({ message: "Signup successfully!" });
  } catch (err: any) {
    console.log(err.message);
    res.status(500).json({ message: "Internal server error" });
  }
});









// on this post route user came with the login details and recieves the jwt token 
app.post("/api/v1/signin",async(req,res) =>{
   const username = req.body.username;
   const password = req.body.password;
   
   const existingUser = await userModel.findOne({
    username,
    password
   })

   if(existingUser)
   {
    const token = jwt.sign({
      id : existingUser._id

    },JWT_TOKEN)
   }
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
//app.post("/api/v1/share:",(req,res) =>{
    
//})









//port
app.listen(3000);