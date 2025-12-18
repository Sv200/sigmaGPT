import express from "express" ;
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";
const app= express();
const port = 3000 ;
app.use(express.json());
app.use(cors());

app.use("/api",chatRoutes);

app.listen(port,(req,res)=>{
    console.log(`app is listening on port ${port}`)
    connectDB();
});

const connectDB = async ()=>{
  
  try {
    await mongoose.connect(process.env.MONGO);
    console.log("connected to database");
  }
  catch(err){
    console.log("unable to connect",err);
  }
}

// app.post("/test",async(req,res)=>{


// });





// import OpenAI from 'openai';

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY, // This is the default and can be omitted
// });

// const response = await client.responses.create({
//   model: 'gpt-4o-mini',
//   instructions: 'You are a coding assistant that talks like a pirate',
//   input: 'joke related to computer science',
// });

// console.log(response.output_text);