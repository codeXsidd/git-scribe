import Anthropic from '@anthropic-ai/sdk';
import { getApiKey } from './config.js';

export async function generateCommitMessage(diff) {
  const apiKey = await getApiKey();
  if (!apiKey) {
    throw new Error('API key is not set. Please run: git-scribe config set <your-key>');
  }

  const anthropic = new Anthropic({
    apiKey,
  });

  const prompt = `You are a commit message generator. I will provide you with a git diff. Your job is to analyze the changes and generate a clear, concise Conventional Commit message.
Return ONLY the commit message without any markdown formatting, prefixes, or explanations. 

Example response:
feat: add git-scribe CLI tool

Here is the diff:
${diff}`;

  const response = await anthropic.messages.create({
    model: 'claude-3-haiku-20240307',
    max_tokens: 100,
    temperature: 0,
    messages: [
      { role: 'user', content: prompt }
    ]
  });

  const textContent = response.content.find(content => content.type === 'text');
  return textContent ? textContent.text.trim() : '';
}
