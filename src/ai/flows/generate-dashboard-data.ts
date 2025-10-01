'use server';

/**
 * @fileOverview A flow for generating realistic dashboard data.
 * - generateDashboardData - Generates data for all dashboard components.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StatsCardDataSchema = z.object({
  title: z.string(),
  value: z.string(),
  change: z.string(),
});

const TimeseriesDataPointSchema = z.object({
  date: z.string().describe('Date in YYYY-MM-DD format'),
  sales: z.number().describe('Sales value for the date'),
});

const PerformanceDataPointSchema = z.object({
  model: z.string().describe('The name of the ML model'),
  accuracy: z.number().describe('Accuracy percentage'),
  precision: z.number().describe('Precision percentage'),
});

const RecentModelSchema = z.object({
  name: z.string().describe('The name of the ML model'),
  algorithm: z.string().describe('The algorithm used'),
  accuracy: z.number().describe('Accuracy percentage'),
  date: z.string().describe('Training date in YYYY-MM-DD format'),
});

const DashboardDataOutputSchema = z.object({
  statsCards: z.array(StatsCardDataSchema).length(4).describe('Data for the four stats cards.'),
  timeSeriesData: z.array(TimeseriesDataPointSchema).length(12).describe('Data for the sales overview timeseries chart.'),
  modelPerformanceData: z.array(PerformanceDataPointSchema).length(5).describe('Data for the model performance comparison chart.'),
  recentModelsData: z.array(RecentModelSchema).length(3).describe('Data for the recent models table.'),
});
export type DashboardDataOutput = z.infer<typeof DashboardDataOutputSchema>;

export async function generateDashboardData(): Promise<DashboardDataOutput> {
  return generateDashboardDataFlow();
}

const prompt = ai.definePrompt({
  name: 'generateDashboardDataPrompt',
  output: { schema: DashboardDataOutputSchema },
  prompt: `You are an expert data synthesizer for business intelligence dashboards.
  
  Generate a complete, realistic, and internally consistent dataset for a machine learning platform's dashboard.
  
  The data should include:
  1.  **Four Stats Cards**: "Total Revenue", "Active Users", "Active Models", and "Avg. Accuracy". Provide a realistic value and a percentage change from the previous period.
  2.  **Time Series Data**: 12 data points for a sales overview chart, showing sales trends over recent, consecutive dates (e.g., daily in the current month).
  3.  **Model Performance Data**: A comparison of 5 common classification models: "Logistic Regression", "Random Forest", "XGBoost", "SVM", and "Neural Network". Provide accuracy and precision for each. XGBoost should generally be the best-performing.
  4.  **Recent Models Data**: A list of 3 recently trained models with their name, algorithm, accuracy, and training date. The names should sound plausible for a business context (e.g., "Customer Churn Predictor").
  
  Ensure the data is formatted correctly according to the output schema.
  `,
});

const generateDashboardDataFlow = ai.defineFlow(
  {
    name: 'generateDashboardDataFlow',
    outputSchema: DashboardDataOutputSchema,
  },
  async () => {
    const { output } = await prompt();
    return output!;
  }
);
