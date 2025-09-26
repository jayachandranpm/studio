"use client";

import { useState } from "react";
import PageHeader from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { recentModelsData } from "@/lib/data";
import { Bot, Loader2 } from "lucide-react";

export default function PredictionsPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [predictionResult, setPredictionResult] = useState<{ prediction: string; confidence: number } | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setPredictionResult(null);
        setTimeout(() => {
            const confidence = Math.random() * (0.99 - 0.7) + 0.7;
            const prediction = confidence > 0.85 ? "Churn" : "No Churn";
            setPredictionResult({ prediction, confidence });
            setIsLoading(false);
        }, 1500);
    };

  return (
    <>
      <PageHeader
        title="Real-Time Predictions"
        description="Use your deployed models to make predictions on new data."
      />
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Prediction Input</CardTitle>
                <CardDescription>Select a model and provide the input data for prediction.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="model">Select Model</Label>
                        <Select defaultValue={recentModelsData[0].name}>
                            <SelectTrigger id="model">
                                <SelectValue placeholder="Select a model" />
                            </SelectTrigger>
                            <SelectContent>
                                {recentModelsData.map(model => (
                                    <SelectItem key={model.name} value={model.name}>{model.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="tenure">Tenure (months)</Label>
                            <Input id="tenure" type="number" defaultValue="12" placeholder="e.g., 24" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="monthly-charges">Monthly Charges ($)</Label>
                            <Input id="monthly-charges" type="number" defaultValue="75.50" placeholder="e.g., 59.99" />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="contract">Contract Type</Label>
                        <Select defaultValue="Month-to-month">
                            <SelectTrigger id="contract">
                                <SelectValue placeholder="Select contract type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Month-to-month">Month-to-month</SelectItem>
                                <SelectItem value="One year">One year</SelectItem>
                                <SelectItem value="Two year">Two year</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                        Get Prediction
                    </Button>
                </form>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Prediction Output</CardTitle>
                <CardDescription>The model's prediction will appear below.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-[300px]">
                {isLoading ? (
                    <Loader2 className="h-16 w-16 animate-spin text-primary" />
                ) : predictionResult ? (
                    <div className="text-center space-y-4">
                        <p className="text-sm text-muted-foreground">Prediction</p>
                        <h3 className={`text-5xl font-bold ${predictionResult.prediction === 'Churn' ? 'text-destructive' : 'text-green-600'}`}>
                            {predictionResult.prediction}
                        </h3>
                        <p className="text-sm text-muted-foreground">Confidence</p>
                        <h4 className="text-3xl font-semibold">{ (predictionResult.confidence * 100).toFixed(1) }%</h4>
                    </div>
                ) : (
                    <div className="text-center text-muted-foreground">
                        <p>Awaiting input...</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </>
  );
}
