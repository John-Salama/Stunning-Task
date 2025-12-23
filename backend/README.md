# Stunning - Prompt Enhancer Backend

Express.js backend API that transforms rough website ideas into detailed, actionable prompts using Groq AI (Llama 3.3 70B).

## Features

- **AI-Powered Enhancement**: Uses Groq's Llama 3.3 70B model
- **Secure API**: Helmet, rate limiting, XSS protection
- **Error Handling**: Comprehensive error management
- **CORS Enabled**: Ready for frontend integration

## Tech Stack

- **Express.js** - Web framework
- **Groq AI** - LLM provider (Llama 3.3 70B)
- **Helmet** - Security headers
- **Express Rate Limit** - Request throttling
- **Compression** - Response compression

## Project Structure

```
backend/
├── app.js              # Express app configuration
├── server.js           # Server entry point
├── config.env          # Environment variables
├── controllers/
│   ├── promptController.js  # Prompt enhancement logic
│   └── errorController.js   # Error handling
├── routes/
│   └── Router.js       # API routes
└── utils/
    ├── AppError.js     # Custom error class
    └── catchAsync.js   # Async error wrapper
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment:**

   Edit `config.env`:

   ```env
   NODE_ENV=development
   PORT=9000
   GROQ_API_KEY=your_groq_api_key_here
   ```

   Get your Groq API key from [console.groq.com](https://console.groq.com)

3. **Run the server:**

   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

## API Endpoints

### POST `/api/v1/enhance-prompt`

Enhances a rough website idea into a detailed, actionable prompt.

**Request:**

```json
{
  "idea": "A portfolio for a freelance photographer with a minimal aesthetic"
}
```

**Response (Success):**

```json
{
  "status": "success",
  "data": {
    "original": "A portfolio for a freelance photographer...",
    "enhanced": "Create a sophisticated portfolio website for a freelance photographer..."
  }
}
```

**Response (Error):**

```json
{
  "status": "error",
  "message": "Please provide a website idea to enhance"
}
```

### Validation Rules

- Minimum 10 characters required
- Maximum 2000 characters allowed
- Empty ideas are rejected

## Rate Limiting

- 100 requests per minute per IP
- Configurable in `app.js`

## Environment Variables

| Variable       | Description      | Default       |
| -------------- | ---------------- | ------------- |
| `NODE_ENV`     | Environment mode | `development` |
| `PORT`         | Server port      | `9000`        |
| `GROQ_API_KEY` | Groq API key     | Required      |

## How Prompt Enhancement Works

The AI enhancer transforms rough ideas by:

1. **Clarifying Purpose** - Defines what the website is for
2. **Identifying Audience** - Who will use the website
3. **Suggesting Sections** - Hero, Features, Testimonials, etc.
4. **Defining Visual Direction** - Style, colors, aesthetic
5. **Adding Functionality** - CTAs, interactions, user flows
6. **Making it Actionable** - Ready to build from

## Error Handling

The API handles various error scenarios:

- Invalid/missing API key (401)
- Rate limit exceeded (429)
- Validation errors (400)
- Server errors (500)

---

Built with ✨ for Stunning
