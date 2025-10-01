'use server';
/**
 * @fileOverview An AI-powered data analysis flow.
 *
 * - analyzeData - A function that accepts a dataset and returns an analysis of the data.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeDataInputSchema = z.object({
  dataset: z
    .string()
    .describe(
      'The dataset to analyze, as a CSV string.'
    ),
});
type AnalyzeDataInput = z.infer<typeof AnalyzeDataInputSchema>;

const AnalyzeDataOutputSchema = z.object({
  analysis: z.string().describe('An analysis of the dataset.'),
});
type AnalyzeDataOutput = z.infer<typeof AnalyzeDataOutputSchema>;

export async function analyzeData(input: AnalyzeDataInput): Promise<AnalyzeDataOutput> {
  return analyzeDataFlow(input);
}

const analyzeDataPrompt = ai.definePrompt({
  name: 'analyzeDataPrompt',
  input: {schema: AnalyzeDataInputSchema},
  output: {schema: AnalyzeDataOutputSchema},
  prompt: `You are an expert data analyst. Analyze the following dataset and provide key trends and insights.\n\nDataset:\n{{dataset}}`,
});

const analyzeDataFlow = ai.defineFlow(
  {
    name: 'analyzeDataFlow',
    inputSchema: AnalyzeDataInputSchema,
    outputSchema: AnalyzeDataOutputSchema,
  },
  async input => {
    const {output} = await analyzeDataPrompt(input);
    return output!;
  }
);
