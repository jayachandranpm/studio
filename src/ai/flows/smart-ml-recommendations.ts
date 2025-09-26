'use server';

/**
 * @fileOverview Provides AI-powered recommendations for machine learning algorithms,
 * features, and approaches based on dataset analysis using Gemini 2.5 Flash.
 *
 * - getSmartMLRecommendations - A function that returns the smart ML recommendations.
 * - SmartMLRecommendationsInput - The input type for the getSmartMLRecommendations function.
 * - SmartMLRecommendationsOutput - The return type for the getSmartMLRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartMLRecommendationsInputSchema = z.object({
  datasetDescription: z
    .string()
    .describe('A detailed description of the dataset, including its purpose, columns, and any known characteristics.'),
});
export type SmartMLRecommendationsInput = z.infer<typeof SmartMLRecommendationsInputSchema>;

const SmartMLRecommendationsOutputSchema = z.object({
  recommendedAlgorithms: z.array(z.string()).describe('A list of recommended machine learning algorithms for the dataset.'),
  recommendedFeatures: z.array(z.string()).describe('A list of recommended features to use for model building.'),
  recommendedApproaches: z.array(z.string()).describe('A list of recommended approaches for building machine learning models with this dataset.'),
});
export type SmartMLRecommendationsOutput = z.infer<typeof SmartMLRecommendationsOutputSchema>;

export async function getSmartMLRecommendations(
  input: SmartMLRecommendationsInput
): Promise<SmartMLRecommendationsOutput> {
  return smartMLRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartMLRecommendationsPrompt',
  input: {schema: SmartMLRecommendationsInputSchema},
  output: {schema: SmartMLRecommendationsOutputSchema},
  prompt: `You are an AI assistant specialized in providing recommendations for machine learning tasks.

  Based on the following description of the dataset, provide the optimal machine learning algorithms, features, and approaches.

  Dataset Description: {{{datasetDescription}}}

  Format your response as a JSON object with the following keys:
  - recommendedAlgorithms: A list of strings representing recommended machine learning algorithms.
  - recommendedFeatures: A list of strings representing recommended features to use for model building.
  - recommendedApproaches: A list of strings representing recommended approaches for building machine learning models with this dataset.
  `,
});

const smartMLRecommendationsFlow = ai.defineFlow(
  {
    name: 'smartMLRecommendationsFlow',
    inputSchema: SmartMLRecommendationsInputSchema,
    outputSchema: SmartMLRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
