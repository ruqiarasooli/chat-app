# AI Chat Application

A simple AI-powered chatbot built as part of the Web Application Development course assignment.

## Features

- **System Prompt:** Configures the chatbot to act as a coding assistant.
- **Conversation Memory:** Stores previous conversations in MongoDB and uses them as context for future responses.
- **Model Selector:** Allows users to choose between different Google Gemini models.
- **AI Responses:** Generates programming-related answers using the Google Gemini API.

## Technologies Used

- Node.js
- Express.js
- EJS
- MongoDB
- Mongoose
- Google Gemini API
- HTML and CSS

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd chat-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and add your credentials:

   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key
   MONGO_URI=your_mongodb_connection_string
   AI_GATEWAY_API_KEY=your_vercel_gateway_key
   ```

   The Google API key and MongoDB URI are required for the chatbot. The Gateway key is used by the optional model-discovery script.

5. Start the application:

   ```bash
   npm run dev
   ```

6. Open your browser at:

   `http://localhost:3000`

## Security

- Never upload your `.env` file.
- Keep API keys and database credentials private.
- Use `.env.example` as a template for environment variables.

## Author

Developed as a Web Application Development course assignment.
