# Web Chat CRM with Next.js and Gemini API

A modern web chat application built with Next.js that integrates with Google's Gemini 1.5 Flash API for intelligent conversational AI responses.

## 🚀 Features

- Real-time chat interface with Next.js and React
- Seamless Gemini API integration for AI responses
- Session-based chat history
- Responsive design with Tailwind CSS
- TypeScript support for type safety
- Automatic message timestamps

## 📋 Requirements

- Node.js 18+
- npm or yarn
- Gemini API Key (provided in `.env.local`)

## 🛠️ Setup

### 1. Installation

```bash
npm install
```

This installs all dependencies including:
- `next`: Next.js framework
- `react` & `react-dom`: React library
- `@google/generative-ai`: Gemini API SDK
- `tailwindcss`: Utility-first CSS framework

### 2. Environment Configuration

The API key is configured in `.env.local`:
```
NEXT_PUBLIC_GEMINI_API_KEY=AIzaSyCWydW2ySz4_Hlyef_m_4TENZeJ1EqWS9U
```

### 3. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
web-chat/
├── app/
│   └── api/
│       └── chat/
│           └── route.ts        # API endpoint for chat
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   └── api/                # API routes
│   └── components/
│       └── ChatComponent.tsx    # Main chat UI component
├── .env.local                  # Environment variables
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Project dependencies
```

## 💬 How It Works

1. **User Input**: User types a message and clicks "Send"
2. **API Request**: The message is sent to `/api/chat` endpoint
3. **Gemini Processing**: The backend calls Google's Gemini API
4. **Response**: AI-generated response is returned as JSON
5. **Display**: Response is displayed in the chat interface with timestamp

## 🧪 Test Cases

### Test Case 1: Basic Greeting
- **Input**: "สวัสดี"
- **Expected**: Friendly greeting response in Thai
- **Purpose**: Verify Thai language support

### Test Case 2: General Question
- **Input**: "What is the capital of Thailand?"
- **Expected**: "Bangkok" mentioned in the response
- **Purpose**: Verify factual knowledge

### Test Case 3: Math Problem
- **Input**: "Calculate 25 + 47"
- **Expected**: "72" in the response
- **Purpose**: Verify arithmetic capabilities

### Test Case 4: Code Explanation
- **Input**: "Explain what the map() function does in JavaScript"
- **Expected**: Clear explanation of JavaScript map function
- **Purpose**: Verify programming knowledge

### Test Case 5: Creative Writing
- **Input**: "Write a short 2-sentence poem about the moon"
- **Expected**: Creative poem about the moon
- **Purpose**: Verify creative capabilities

### Test Case 6: Translation
- **Input**: "Translate 'Thank you' to Japanese"
- **Expected**: "ありがとう (arigatou)" mentioned
- **Purpose**: Verify translation capabilities

### Test Case 7: Advice Request
- **Input**: "Give me tips for learning a new programming language"
- **Expected**: Multiple practical tips provided
- **Purpose**: Verify advice quality

### Test Case 8: Error Handling
- **Input**: (Leave message empty and click send)
- **Expected**: No request sent, input field remains empty
- **Purpose**: Verify form validation

## 🔧 API Endpoint

### POST /api/chat

**Request:**
```json
{
  "message": "Your message here",
  "sessionId": "unique_session_id"
}
```

**Response (Success):**
```json
{
  "success": true,
  "reply": "AI response text",
  "timestamp": "2026-01-22T08:30:00.000Z"
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Error message"
}
```

## 🎨 UI Components

### ChatComponent
Main chat interface with:
- Message display area with scrolling
- User and assistant message differentiation
- Loading animation during API call
- Input form with send button
- Session ID display
- Auto-scrolling to latest message

## 🔐 Security Notes

- API key is stored in `.env.local` (not committed to git)
- The key has access restrictions on the API side
- Only the specific Gemini endpoint is accessible

## 📚 Technologies Used

- **Next.js 16**: React framework with App Router
- **React 19**: UI library
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS 4**: Utility-first CSS
- **Google Gemini 1.5 Flash**: AI/LLM API
- **Node.js**: Backend runtime

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
1. Push to GitHub
2. Connect repository to Vercel
3. Set environment variable `NEXT_PUBLIC_GEMINI_API_KEY` in Vercel dashboard
4. Deploy

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
npx next dev -p 3001
```

### API key not working
- Verify the key in `.env.local`
- Ensure the key has appropriate API permissions in Google Cloud

### Chat not responding
- Check network tab in browser dev tools
- Verify API endpoint URL in ChatComponent.tsx
- Check console for error messages

## 📝 License

This project is provided as-is for demonstration purposes.

## 🤝 Support

For issues or questions, please check:
1. The error message in browser console
2. Network requests in DevTools
3. Server logs in terminal
