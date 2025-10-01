"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Bot, CheckCircle, Cpu, Loader2, Sparkles, XCircle } from "lucide-react";
import { sampleDataset } from "@/lib/data";
import { getSmartMLRecommendations, SmartMLRecommendationsOutput } from "@/ai/flows/smart-ml-recommendations";
import { useToast } from "@/hooks/use-toast";
import ConfusionMatrix, { ConfusionMatrixData } from "./confusion-matrix";
import RocCurveChart, { RocCurveData } from "./roc-curve-chart";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import { ScrollArea } from "../ui/scroll-area";

const algorithms = {
  classification: [
    { id: 'random_forest', name: 'Random Forest', baseAccuracy: 91, basePrecision: 92 },
    { id: 'xgboost', name: 'XGBoost', baseAccuracy: 93, basePrecision: 94 },
    { id: 'svm', name: 'Support Vector Machine', baseAccuracy: 88, basePrecision: 89 },
    { id: 'logistic_regression', name: 'Logistic Regression', baseAccuracy: 85, basePrecision: 87 },
    { id: 'neural_network', name: 'Neural Network', baseAccuracy: 90, basePrecision: 91 },
  ],
};

type EvaluationMetrics = {
    accuracy: number;
    precision: number;
    recall: number;
    f1Score: number;
    rocData: RocCurveData;
    confusionMatrix: ConfusionMatrixData;
};

export default function ModelBuilderClient() {
  const [activeTab, setActiveTab] = useState("data-prep");
  const [targetColumn, setTargetColumn] = useState<string | null>(null);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [selectedAlgorithmId, setSelectedAlgorithmId] = useState<string | null>(null);
  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [isTrained, setIsTrained] = useState(false);
  const [isRecommending, setIsRecommending] = useState(false);
  const [recommendations, setRecommendations] = useState<SmartMLRecommendationsOutput | null>(null);
  const [evaluation, setEvaluation] = useState<EvaluationMetrics | null>(null);
  const { toast } = useToast();

  const features = sampleDataset.columns.filter(c => c !== 'customerID');

  useEffect(() => {
    if (isTraining) {
      setTrainingProgress(0);
      setIsTrained(false);
      const interval = setInterval(() => {
        setTrainingProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsTraining(false);
            setIsTrained(true);
            generateEvaluation();
            setActiveTab("evaluate");
            return 100;
          }
          return prev + 10;
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [isTraining]);

  const generateEvaluation = () => {
    const selectedAlgo = algorithms.classification.find(a => a.id === selectedAlgorithmId);
    if (!selectedAlgo) return;

    // Simulate metric variations based on feature count and algorithm choice
    const featureCountFactor = Math.min(1, selectedFeatures.length / 10) * 0.05; // Max 5% boost
    const randomFactor = (Math.random() - 0.5) * 0.02; // +/- 1% variance

    const accuracy = selectedAlgo.baseAccuracy + featureCountFactor * 100 + randomFactor * 100;
    const precision = selectedAlgo.basePrecision + featureCountFactor * 100 + randomFactor * 100;
    const recall = accuracy * 0.98 + (Math.random() - 0.5) * 0.03 * 100;
    const f1Score = 2 * (precision * recall) / (precision + recall);

    const tp = Math.round(accuracy * 10);
    const fn = 1000 - tp;
    const fp = Math.round((100 - precision) * 0.2);
    const tn = 200 - fp;

    setEvaluation({
      accuracy,
      precision,
      recall,
      f1Score,
      confusionMatrix: {
        labels: ['No Churn', 'Churn'],
        values: [[tn, fp], [fn, tp]],
      },
      rocData: {
        auc: 0.92 + (featureCountFactor + randomFactor),
        points: [
            { fpr: 0.0, tpr: 0.0, name: 'ROC' },
            { fpr: 0.01, tpr: 0.12 + randomFactor * 2, name: 'ROC' },
            { fpr: 0.1, tpr: 0.50 + randomFactor * 2, name: 'ROC' },
            { fpr: 0.2, tpr: 0.78 + randomFactor * 2, name: 'ROC' },
            { fpr: 0.5, tpr: 0.94 + randomFactor, name: 'ROC' },
            { fpr: 1.0, tpr: 1.0, name: 'ROC' },
            { fpr: 0.0, tpr: 0.0, name: 'Baseline' },
            { fpr: 1.0, tpr: 1.0, name: 'Baseline' },
        ],
      }
    });
  };

  const handleStartTraining = () => {
    if (targetColumn && selectedAlgorithmId) {
      setIsTraining(true);
    } else {
      toast({
        variant: "destructive",
        title: "Incomplete Setup",
        description: "Please select a target column and an algorithm before training.",
      });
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
        description: "Suggested algorithms and features are now highlighted.",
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

  const resetBuilder = () => {
    setIsTrained(false);
    setTrainingProgress(0);
    setSelectedAlgorithmId(null);
    setTargetColumn(null);
    setSelectedFeatures([]);
    setEvaluation(null);
    setRecommendations(null);
    setActiveTab('data-prep');
  }

  const recommendedAlgoIds = recommendations?.recommendedAlgorithms.map(a => a.toLowerCase().replace(/ /g, '_')) || [];

  return (
    <Card>
      <CardContent className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="data-prep">1. Data Prep</TabsTrigger>
            <TabsTrigger value="algorithm" disabled={!targetColumn}>2. Algorithm</TabsTrigger>
            <TabsTrigger value="train" disabled={!selectedAlgorithmId}>3. Train</TabsTrigger>
            <TabsTrigger value="evaluate" disabled={!isTrained}>4. Evaluate</TabsTrigger>
          </TabsList>

          <TabsContent value="data-prep" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Data Preparation</CardTitle>
                <CardDescription>Select your target variable and the features to include in the model.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="target-column">Target Column (what to predict)</Label>
                  <Select onValueChange={(value) => { setTargetColumn(value); setSelectedFeatures(features.filter(f => f !== value)); }} value={targetColumn || ""}>
                    <SelectTrigger id="target-column">
                      <SelectValue placeholder="Select a column" />
                    </SelectTrigger>
                    <SelectContent>
                      {features.map(col => <SelectItem key={col} value={col}>{col}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                {targetColumn && (
                  <div>
                    <Label className="flex items-center gap-2 mb-2">
                        Features (input variables)
                        {recommendations && <Badge variant="secondary" className="bg-accent/80 text-accent-foreground"><Sparkles className="h-3 w-3 mr-1"/>AI Suggestions</Badge>}
                    </Label>
                    <ScrollArea className="h-64 rounded-md border p-4">
                      <div className="space-y-2">
                        {features.filter(f => f !== targetColumn).map(feature => (
                          <div key={feature} className={cn("flex items-center space-x-2 p-2 rounded-md", recommendations?.recommendedFeatures.includes(feature) && "bg-accent/10")}>
                            <Checkbox 
                              id={feature} 
                              checked={selectedFeatures.includes(feature)}
                              onCheckedChange={(checked) => {
                                setSelectedFeatures(prev => checked ? [...prev, feature] : prev.filter(f => f !== feature))
                              }}
                            />
                            <Label htmlFor={feature} className="w-full cursor-pointer">{feature}</Label>
                            {recommendations?.recommendedFeatures.includes(feature) && <Sparkles className="h-4 w-4 text-accent" />}
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                )}
                <Button onClick={() => setActiveTab('algorithm')} disabled={!targetColumn}>Next: Select Algorithm</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="algorithm" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Algorithm Selection</CardTitle>
                <CardDescription>Choose a machine learning algorithm for your model. Use AI for suggestions!</CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={handleGetRecommendations} disabled={isRecommending} className="mb-6">
                  {isRecommending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Get AI Recommendations
                </Button>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {algorithms.classification.map(algo => (
                    <div
                      key={algo.id}
                      onClick={() => setSelectedAlgorithmId(algo.id)}
                      className={cn(
                        "rounded-lg border p-4 cursor-pointer transition-all",
                        selectedAlgorithmId === algo.id ? "ring-2 ring-primary border-primary" : "hover:border-primary/50",
                         recommendedAlgoIds.includes(algo.id) && "bg-accent/10 border-accent"
                      )}
                    >
                      <h4 className="font-semibold flex items-center justify-between">
                        {algo.name}
                        {recommendedAlgoIds.includes(algo.id) && <Badge variant="secondary" className="bg-accent text-accent-foreground"><Sparkles className="h-3 w-3 mr-1"/>AI Pick</Badge>}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">{algo.name}</p>
                    </div>
                  ))}
                </div>
                 {recommendations && (
                    <Card className="mt-6 bg-secondary/50">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2"><Bot /> AI Approach</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            {recommendations.recommendedApproaches.map((approach, i) => (
                                <p key={i}>{approach}</p>
                            ))}
                        </CardContent>
                    </Card>
                )}
                <Button onClick={() => setActiveTab('train')} disabled={!selectedAlgorithmId} className="mt-6">Next: Train Model</Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="train" className="mt-6">
             <Card>
              <CardHeader>
                <CardTitle>Model Training</CardTitle>
                <CardDescription>Start the training process for your model.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center space-y-6 h-96">
                {isTraining || isTrained ? (
                  <>
                    <div className="flex items-center space-x-2 text-lg font-medium">
                      {isTraining && <Loader2 className="h-6 w-6 animate-spin" />}
                      {isTrained && <CheckCircle className="h-6 w-6 text-green-500" />}
                      <span>{isTraining ? `Training ${selectedAlgorithmId}...` : 'Training Complete!'}</span>
                    </div>
                    <Progress value={trainingProgress} className="w-full max-w-md" />
                    <p className="text-muted-foreground">{trainingProgress}%</p>
                  </>
                ) : (
                  <>
                    <Cpu className="h-24 w-24 text-primary/50" />
                    <p className="text-center text-muted-foreground">Ready to train the '{selectedAlgorithmId}' model on '{targetColumn}' with {selectedFeatures.length} features.</p>
                    <Button onClick={handleStartTraining} size="lg">Start Training</Button>
                  </>
                )}
                 {isTrained && <Button onClick={() => setActiveTab('evaluate')} className="mt-6">View Evaluation</Button>}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="evaluate" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Model Evaluation</CardTitle>
                <CardDescription>Review the performance of your trained '{selectedAlgorithmId}' model.</CardDescription>
              </CardHeader>
                {evaluation ? (
                  <CardContent className="space-y-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                        <div className="p-4 rounded-lg bg-card border">
                            <p className="text-sm text-muted-foreground">Accuracy</p>
                            <p className="text-2xl font-bold">{evaluation.accuracy.toFixed(1)}%</p>
                        </div>
                        <div className="p-4 rounded-lg bg-card border">
                            <p className="text-sm text-muted-foreground">Precision</p>
                            <p className="text-2xl font-bold">{evaluation.precision.toFixed(1)}%</p>
                        </div>
                        <div className="p-4 rounded-lg bg-card border">
                            <p className="text-sm text-muted-foreground">Recall</p>
                            <p className="text-2xl font-bold">{evaluation.recall.toFixed(1)}%</p>
                        </div>
                        <div className="p-4 rounded-lg bg-card border">
                            <p className="text-sm text-muted-foreground">F1 Score</p>
                            <p className="text-2xl font-bold">{evaluation.f1Score.toFixed(1)}%</p>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <ConfusionMatrix data={evaluation.confusionMatrix} />
                        <RocCurveChart data={evaluation.rocData} />
                    </div>
                    <Button onClick={resetBuilder}>Build Another Model</Button>
                  </CardContent>
                ) : (
                    <CardContent className="flex flex-col items-center justify-center h-64">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-muted-foreground mt-4">Generating evaluation results...</p>
                    </CardContent>
                )}
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
