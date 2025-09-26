'use server';

/**
 * @fileOverview A flow for predicting customer churn.
 *
 * - predictChurn - A function that predicts customer churn based on input data.
 * - PredictChurnInput - The input type for the predictChurn function.
 * - PredictChurnOutput - The return type for the predictChurn function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const PredictChurnInputSchema = z.object({
  tenure: z.number().describe('The tenure of the customer in months.'),
  monthlyCharges: z.number().describe('The monthly charges for the customer.'),
  contract: z
    .string()
    .describe('The contract type of the customer (e.g., "Month-to-month").'),
});
export type PredictChurnInput = z.infer<typeof PredictChurnInputSchema>;

export const PredictChurnOutputSchema = z.object({
  prediction: z.string().describe('The churn prediction, either "Churn" or "No Churn".'),
  confidence: z
    .number()
    .min(0)
    .max(1)
    .describe('The confidence of the prediction, from 0 to 1.'),
});
export type PredictChurnOutput = z.infer<typeof PredictChurnOutputSchema>;

export async function predictChurn(input: PredictChurnInput): Promise<PredictChurnOutput> {
  return predictChurnFlow(input);
}

const predictChurnPrompt = ai.definePrompt({
  name: 'predictChurnPrompt',
  input: {schema: PredictChurnInputSchema},
  output: {schema: PredictChurnOutputSchema},
  prompt: `You are an expert in customer churn prediction. Based on the following customer data, predict whether the customer will churn or not.

  The primary reasons for churn in this dataset are high monthly charges, short tenure, and month-to-month contracts.

  - Tenure: {{{tenure}}} months
  - Monthly Charges: {{{monthlyCharges}}}
  - Contract: "{{{contract}}}"

  Provide a "Churn" or "No Churn" prediction and a confidence score between 0 and 1. A higher confidence score means you are more certain.
  If the contract is "Month-to-month", the likelihood of churn is significantly higher.
  If the tenure is less than 12 months, the likelihood of churn is higher.
  If the monthly charges are high (e.g. > $70), the likelihood of churn is higher.
  `,
});

const predictChurnFlow = ai.defineFlow(
  {
    name: 'predictChurnFlow',
    inputSchema: PredictChurnInputSchema,
    outputSchema: PredictChurnOutputSchema,
  },
  async input => {
    const {output} = await predictChurnPrompt(input);
    return output!;
  }
);
