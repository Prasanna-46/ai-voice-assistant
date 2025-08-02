import type { NextApiRequest, NextApiResponse } from 'next';
import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import os from 'os';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { prompt, audioBase64 } = req.body;

  if (audioBase64) {
    try {
      const buf = Buffer.from(audioBase64, 'base64');

      // Save to a temporary .wav file
      const tempFilePath = path.join(os.tmpdir(), `temp-audio-${Date.now()}.wav`);
      fs.writeFileSync(tempFilePath, buf);

      const transcription = await openai.audio.transcriptions.create({
        file: fs.createReadStream(tempFilePath),
        model: 'whisper-1',
        response_format: 'text',
      });

      const transcript = transcription as unknown as string;

      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: transcript }],
      });

      // Clean up temp file
      fs.unlinkSync(tempFilePath);

      return res.status(200).json({
        transcript,
        reply: completion.choices[0].message?.content || '',
      });
    } catch (err: any) {
      console.error('OpenAI error:', err);
      return res.status(500).json({ error: 'Transcription or Completion failed.' });
    }
  }

  // Fallback mock
  res.status(200).json({
    transcript: prompt,
    reply: `🤖 Mock reply to "${prompt}"`,
  });
}
