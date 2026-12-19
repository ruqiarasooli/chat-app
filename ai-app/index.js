import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
//import { generateText, gateway } from "ai";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import path from "path";
import { fileURLToPath } from "url";
// const result = await generateText({
//   model: google("gemini-3.5-flash-lite"),
//   prompt: "How to remove npm pkg? list only cmds.",
// });

// // console.log(result);
// console.log(result.text)
// console.log(result.content);
// console.log(result.toolCalls);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// chatSchema
const chatSchema = new mongoose.Schema({
    user_prompt: {
        type: String, 
        required: true,
        trim: true
    },
    ai_response: {
        type: String,
        trim: true
    }
}, {timestamps: true});

const Chat = mongoose.model("chat", chatSchema);

// const chats = [
//   {
//     user_prompt: "lorem ipsum dollar amit...",
//     ai_response:
//       "lorem ipsum dollar amit... lorem ipsum dollar amit... lorem ipsum dollar amit... lorem ipsum dollar amit... lorem ipsum dollar amit...",
//   }
// ];



// api endpoints
app.get("/", async (req, res)=>{
    const chats = await Chat.find();
    res.render("home", {chats});
});





app.post("/new", async (req, res) => {
  console.log(req.body);

  const prompt = req.body.prompt.trim();

  // Get previous conversations from MongoDB
  const previousChats = await Chat.find().sort({ createdAt: 1 });

  // Convert previous conversations into messages
  const messages = [];

  previousChats.forEach(chat => {
    messages.push({
      role: "user",
      content: chat.user_prompt
    });

    messages.push({
      role: "assistant",
      content: chat.ai_response
    });
  });

  // Add the new user question
  messages.push({
    role: "user",
    content: prompt
  });

  // Available models from Vercel AI Gateway
 const allowedModels = [
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash"
];

const selectedModel = allowedModels.includes(req.body.model)
  ? req.body.model
  : "gemini-3.5-flash-lite";
  // Generate AI response
  const { text } = await generateText({
    model: google(selectedModel),

    instructions: `You are a coding assistant.
    Rules:
    - Answer questions about programming and previous conversation context.
    - Keep answers short (maximum 5 lines).
    - Use code examples when helpful.
    - If the question is not about coding, reply exactly:
      "Sorry, I can only help with coding questions."`,

    messages: messages
  });

  // Save conversation in MongoDB
  await Chat.insertOne({
    user_prompt: prompt,
    ai_response: text
  });

  res.redirect("/");
});


















/*




function runApp() {
    app.listen(3000, ()=>console.log("Server is running at: http://localhost:3000"));
}


mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("connected to the database.");
    runApp();
}).catch((e)=>console.error(`Error while connection to the database.\nError: ${e}`));


*/



// Cache the database connection for Vercel serverless functions
const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connected to the database.");
  } catch (e) {
    console.error(`Error while connecting to the database.\nError: ${e}`);
  }
};

// Connect on startup
await connectDB();

// Only run app.listen() locally (Vercel handles the server automatically)
if (process.env.NODE_ENV !== "production") {
  app.listen(3000, () => {
    console.log("Server is running at: http://localhost:3000");
  });
}

// Export the Express app for Vercel
export default app;