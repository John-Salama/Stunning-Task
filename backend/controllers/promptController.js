const axios = require('axios');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

/**
 * Prompt Enhancement Controller
 *
 * This controller handles the transformation of rough website ideas
 * into clear, actionable prompts using Groq AI (Llama model).
 *
 * The enhancement focuses on:
 * - Clarifying the website's purpose and target audience
 * - Suggesting specific features and sections
 * - Defining visual style and tone
 * - Making the prompt actionable for website builders
 */

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const SYSTEM_PROMPT = `You are an expert website strategist and UX designer. Your job is to take a rough, vague website idea and transform it into a clear, detailed, and actionable prompt that can be used to build a professional website.

When enhancing a prompt, you should:
1. **Clarify the Purpose**: Define what the website is for and what problems it solves
2. **Identify Target Audience**: Who will use this website and what are their needs
3. **Suggest Key Sections**: Recommend specific pages and sections (Hero, Features, Testimonials, etc.)
4. **Define Visual Direction**: Suggest a style, color palette mood, and overall aesthetic
5. **Add Functionality**: Recommend interactive elements, CTAs, and user flows
6. **Keep it Actionable**: Make sure the prompt is specific enough to build from

Your response should be a well-structured, enhanced prompt that maintains the original intent while adding professional depth and clarity. Keep it concise but comprehensive (around 150-250 words).

Format your response as a clear, flowing prompt - not as a bulleted list. Write it as if you're briefing a designer/developer on exactly what to build.`;

/**
 * Enhance a rough website idea into a detailed, actionable prompt
 */
exports.enhancePrompt = catchAsync(async (req, res, next) => {
  const { idea } = req.body;

  // Validate input
  if (!idea || typeof idea !== 'string') {
    return next(new AppError('Please provide a website idea to enhance', 400));
  }

  if (idea.trim().length < 10) {
    return next(
      new AppError(
        'Please provide a more detailed idea (at least 10 characters)',
        400
      )
    );
  }

  if (idea.length > 2000) {
    return next(
      new AppError(
        'Idea is too long. Please keep it under 2000 characters',
        400
      )
    );
  }

  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey || apiKey === 'your_groq_api_key_here') {
    return next(
      new AppError(
        'Groq API key is not configured. Please add your API key to config.env',
        500
      )
    );
  }

  try {
    // Call Groq API using axios
    const response = await axios.post(
      GROQ_API_URL,
      {
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: SYSTEM_PROMPT,
          },
          {
            role: 'user',
            content: `Please enhance this website idea into a clear, actionable prompt:\n\n"${idea.trim()}"`,
          },
        ],
        temperature: 0.7,
        max_tokens: 1024,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const enhancedPrompt = response.data.choices?.[0]?.message?.content;

    if (!enhancedPrompt) {
      return next(
        new AppError(
          'Failed to generate enhanced prompt. Please try again',
          500
        )
      );
    }

    res.status(200).json({
      status: 'success',
      data: {
        original: idea.trim(),
        enhanced: enhancedPrompt.trim(),
      },
    });
  } catch (error) {
    console.error('Prompt enhancement error:', error);

    // Handle axios specific errors
    if (error.response) {
      const { status } = error.response;
      if (status === 401) {
        return next(new AppError('Invalid Groq API key', 401));
      }
      if (status === 429) {
        return next(
          new AppError('Rate limit exceeded. Please try again in a moment', 429)
        );
      }
      return next(
        new AppError('Failed to enhance prompt. Please try again', 500)
      );
    }

    return next(
      new AppError('An error occurred while enhancing your prompt', 500)
    );
  }
});
