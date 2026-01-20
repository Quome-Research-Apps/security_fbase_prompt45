'use server';

/**
 * @fileOverview An AI agent that analyzes reviews and suggests improvements.
 *
 * - analyzeReview - A function that handles the review analysis process.
 * - AnalyzeReviewInput - The input type for the analyzeReview function.
 * - AnalyzeReviewOutput - The return type for the analyzeReview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeReviewInputSchema = z.object({
  reviewText: z
    .string()
    .describe('The text content of the review to be analyzed.'),
  serviceType: z
    .string()
    .describe('The type of service that the review is for (e.g., "web design", "plumbing", "writing").'),
});
export type AnalyzeReviewInput = z.infer<typeof AnalyzeReviewInputSchema>;

const AnalyzeReviewOutputSchema = z.object({
  overallSentiment: z
    .string()
    .describe('The overall sentiment of the review (positive, negative, neutral).'),
  areasForImprovement: z
    .string()
    .describe('Specific, actionable suggestions for service improvement based on the review.'),
});
export type AnalyzeReviewOutput = z.infer<typeof AnalyzeReviewOutputSchema>;

export async function analyzeReview(input: AnalyzeReviewInput): Promise<AnalyzeReviewOutput> {
  return analyzeReviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeReviewPrompt',
  input: {schema: AnalyzeReviewInputSchema},
  output: {schema: AnalyzeReviewOutputSchema},
  prompt: `You are an AI assistant designed to analyze customer reviews for {{serviceType}} services and provide actionable insights.

  Analyze the following review text and provide:
  1.  The overall sentiment of the review (positive, negative, or neutral).
  2.  Specific, actionable suggestions for service improvement based on the review.

  Review Text: {{{reviewText}}}

  Format your response as a JSON object:
  {
    "overallSentiment": "Sentiment",
    "areasForImprovement": "Suggestions for improvement"
  }`,
});

const analyzeReviewFlow = ai.defineFlow(
  {
    name: 'analyzeReviewFlow',
    inputSchema: AnalyzeReviewInputSchema,
    outputSchema: AnalyzeReviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
