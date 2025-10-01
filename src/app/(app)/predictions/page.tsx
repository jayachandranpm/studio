"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bot, Loader2 } from "lucide-react";
import { predictChurn, PredictChurnOutput } from "@/ai/flows/predict-churn";
import { useToast } from "@/hooks/use-toast";
import { generateDashboardData, DashboardDataOutput } from "@/ai/flows/generate-dashboard-data";

type RecentModel = DashboardDataOutput['recentModelsData'][number];

export default function PredictionsPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [isModelsLoading, setIsModelsLoading] = useState(true);
    const [models, setModels] = useState<RecentModel[]>([]);
    const [selectedModel, setSelectedModel] = useState<string>('');
    const [predictionResult, setPredictionResult] = useState<PredictChurnOutput | null>(null);
    const [tenure, setTenure] = useState("12");
    const [monthlyCharges, setMonthlyCharges] = useState("75.50");
    const [contract, setContract] = useState("Month-to-month");
    const { toast } = useToast();

    useEffect(() => {
        async function fetchModels() {
            try {
                const data = await generateDashboardData();
                setModels(data.recentModelsData);
                if (data.recentModelsData.length > 0) {
                    setSelectedModel(data.recentModelsData[0].name);
                }
            } catch (error) {
                console.error("Failed to fetch models:", error);
                toast({
                    variant: "destructive",
                    title: "Failed to load models",
                    description: "Could not fetch the list of available models.",
                });
            } finally {
                setIsModelsLoading(false);
            }
        }
        fetchModels();
    }, [toast]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setPredictionResult(null);
        try {
            const result = await predictChurn({
                tenure: Number(tenure),
                monthlyCharges: Number(monthlyCharges),
                contract: contract,
            });
            setPredictionResult(result);
        } catch (error) {
            console.error("Prediction failed:", error);
            toast({
                variant: "destructive",
                title: "Prediction Failed",
                description: "Could not get a prediction from the AI. Please try again.",
            });
        } finally {
            setIsLoading(false);
        }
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
                        <Select 
                            value={selectedModel} 
                            onValueChange={setSelectedModel}
                            disabled={isModelsLoading || models.length === 0}
                        >
                            <SelectTrigger id="model">
                                <SelectValue placeholder={isModelsLoading ? "Loading models..." : "Select a model"} />
                            </SelectTrigger>
                            <SelectContent>
                                {models.map(model => (
                                    <SelectItem key={model.name} value={model.name}>{model.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="tenure">Tenure (months)</Label>
                            <Input id="tenure" type="number" value={tenure} onChange={(e) => setTenure(e.target.value)} placeholder="e.g., 24" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="monthly-charges">Monthly Charges ($)</Label>
                            <Input id="monthly-charges" type="number" value={monthlyCharges} onChange={(e) => setMonthlyCharges(e.target.value)} placeholder="e.g., 59.99" />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="contract">Contract Type</Label>
                        <Select value={contract} onValueChange={setContract}>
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
                    <Button type="submit" className="w-full" disabled={isLoading || !selectedModel}>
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
