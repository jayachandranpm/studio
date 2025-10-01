"use client";

import { useState } from "react";
import { Bot, FileCheck2, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { analyzeData } from "@/ai/flows/ai-data-analysis";
import type { SmartMLRecommendationsOutput } from "@/ai/flows/smart-ml-recommendations";
import { getSmartMLRecommendations } from "@/ai/flows/smart-ml-recommendations";
import { sampleDataset } from "@/lib/data";
import { ScrollArea } from "@/components/ui/scroll-area";
import ModelBuilderClient from "@/components/ml-builder/model-builder-client";
import PageHeader from "@/components/page-header";

export default function AiInsightsPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isRecommending, setIsRecommending] = useState(false);
  const [recommendations, setRecommendations] = useState<SmartMLRecommendationsOutput | null>(null);
  const { toast } = useToast();

  const handleAiAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    try {
      const csvHeader = sampleDataset.columns.join(',');
      const csvRows = sampleDataset.rows.slice(0, 50).map(row =>
        sampleDataset.columns.map(col => `"${row[col]}"`).join(',')
      );
      const csvString = [csvHeader, ...csvRows].join('\n');

      const result = await analyzeData({ dataset: csvString });
      setAnalysisResult(result.analysis);
      toast({
        title: "AI Analysis Complete",
        description: "Insights on the sample dataset are ready.",
      });
    } catch (error) {
      console.error("AI Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "AI Analysis Failed",
        description: "Could not get insights from the AI. Please try again.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGetRecommendations = async () => {
    setIsRecommending(true);
    setRecommendations(null);
    try {
      const result = await getSmartMLRecommendations({
        datasetDescription: "A customer churn dataset for a telecom company with user demographics, account information, and services they've signed up for. The goal is to predict customer churn.",
      });
      setRecommendations(result);
      toast({
        title: "AI Recommendations Ready!",
        description: "Proceed to the model builder to see the suggestions.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Recommendation Failed",
        description: "Could not get recommendations. Please try again.",
      });
    } finally {
      setIsRecommending(false);
    }
  };

  return (
    <>
      <PageHeader
        title="AI Insights & Model Builder"
        description="Analyze your data, get AI-powered recommendations, and build a model in one place."
      />
      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-6 w-6" />
              Step 1: AI Data Analysis
            </CardTitle>
            <CardDescription>Get automated insights about the sample 'customer_churn.csv' dataset. This helps understand the data before building a model.</CardDescription>
          </CardHeader>
          <CardContent>
            {analysisResult ? (
              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2"><FileCheck2 className="text-green-500" />Analysis Complete</h4>
                <ScrollArea className="h-[200px] p-4 border rounded-md bg-secondary/30">
                  <p className="text-sm whitespace-pre-wrap">{analysisResult}</p>
                </ScrollArea>
                <Button onClick={handleAiAnalysis} disabled={isAnalyzing} variant="outline">
                  {isAnalyzing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Re-analyze
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-start space-y-2">
                <p className="text-sm text-muted-foreground">
                  Click the button to let our AI provide key trends and insights from your data.
                </p>
                <Button onClick={handleAiAnalysis} disabled={isAnalyzing}>
                  {isAnalyzing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                  Analyze with AI
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              Step 2: Get AI Recommendations
            </CardTitle>
            <CardDescription>Let AI suggest the best algorithms and features for building a churn prediction model.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="flex flex-col items-start space-y-2">
                <p className="text-sm text-muted-foreground">
                    After analyzing the data, get recommendations to guide your model-building process.
                </p>
                <Button onClick={handleGetRecommendations} disabled={isRecommending}>
                    {isRecommending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Get AI Recommendations
                </Button>
             </div>
          </CardContent>
        </Card>
        
        <ModelBuilderClient recommendations={recommendations} isRecommending={isRecommending} />

      </div>
    </>
  );
}
