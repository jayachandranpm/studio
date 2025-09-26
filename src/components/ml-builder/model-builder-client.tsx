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
import { getSmartMLRecommendations } from "@/ai/flows/smart-ml-recommendations";
import { useToast } from "@/hooks/use-toast";
import ConfusionMatrix from "./confusion-matrix";
import RocCurveChart from "./roc-curve-chart";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import { ScrollArea } from "../ui/scroll-area";

const algorithms = {
  classification: [
    { id: 'random_forest', name: 'Random Forest', description: 'Good for mixed data types, feature importance.' },
    { id: 'xgboost', name: 'XGBoost', description: 'High performance, gradient boosting.' },
    { id: 'svm', name: 'Support Vector Machine', description: 'Effective in high dimensional spaces.' },
    { id: 'logistic_regression', name: 'Logistic Regression', description: 'Simple, interpretable baseline model.' },
    { id: 'neural_network', name: 'Neural Network', description: 'Complex, non-linear relationships.' },
  ],
};

export default function ModelBuilderClient() {
  const [activeTab, setActiveTab] = useState("data-prep");
  const [targetColumn, setTargetColumn] = useState<string | null>(null);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<string | null>(null);
  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [isTrained, setIsTrained] = useState(false);
  const [isRecommending, setIsRecommending] = useState(false);
  const [recommendations, setRecommendations] = useState<string[]>([]);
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
            setActiveTab("evaluate");
            return 100;
          }
          return prev + 10;
        });
      }, 500);
      return () => clearInterval(interval);
    }
  }, [isTraining]);

  const handleStartTraining = () => {
    if (targetColumn && selectedAlgorithm) {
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
    setRecommendations([]);
    try {
      const result = await getSmartMLRecommendations({
        datasetDescription: "A customer churn dataset for a telecom company with user demographics, account information, and services they've signed up for. The goal is to predict customer churn.",
      });
      setRecommendations(result.recommendedAlgorithms.map(a => a.toLowerCase().replace(/ /g, '_')));
      toast({
        title: "AI Recommendations Ready!",
        description: "Suggested algorithms are now highlighted.",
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
    <Card>
      <CardContent className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="data-prep">1. Data Prep</TabsTrigger>
            <TabsTrigger value="algorithm" disabled={!targetColumn}>2. Algorithm</TabsTrigger>
            <TabsTrigger value="train" disabled={!selectedAlgorithm}>3. Train</TabsTrigger>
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
                  <Select onValueChange={(value) => { setTargetColumn(value); setSelectedFeatures(features.filter(f => f !== value)); }}>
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
                    <Label>Features (input variables)</Label>
                    <ScrollArea className="h-64 rounded-md border p-4">
                      <div className="space-y-2">
                        {features.filter(f => f !== targetColumn).map(feature => (
                          <div key={feature} className="flex items-center space-x-2">
                            <Checkbox 
                              id={feature} 
                              defaultChecked={true}
                              onCheckedChange={(checked) => {
                                setSelectedFeatures(prev => checked ? [...prev, feature] : prev.filter(f => f !== feature))
                              }}
                            />
                            <Label htmlFor={feature}>{feature}</Label>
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
                      onClick={() => setSelectedAlgorithm(algo.id)}
                      className={cn(
                        "rounded-lg border p-4 cursor-pointer transition-all",
                        selectedAlgorithm === algo.id ? "ring-2 ring-primary border-primary" : "hover:border-primary/50",
                         recommendations.includes(algo.id) && "bg-accent/10 border-accent"
                      )}
                    >
                      <h4 className="font-semibold flex items-center justify-between">
                        {algo.name}
                        {recommendations.includes(algo.id) && <Badge variant="secondary" className="bg-accent text-accent-foreground"><Sparkles className="h-3 w-3 mr-1"/>AI Pick</Badge>}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">{algo.description}</p>
                    </div>
                  ))}
                </div>
                <Button onClick={() => setActiveTab('train')} disabled={!selectedAlgorithm} className="mt-6">Next: Train Model</Button>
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
                      <span>{isTraining ? `Training ${selectedAlgorithm}...` : 'Training Complete!'}</span>
                    </div>
                    <Progress value={trainingProgress} className="w-full max-w-md" />
                    <p className="text-muted-foreground">{trainingProgress}%</p>
                  </>
                ) : (
                  <>
                    <Cpu className="h-24 w-24 text-primary/50" />
                    <p className="text-center text-muted-foreground">Ready to train the '{selectedAlgorithm}' model on '{targetColumn}' with {selectedFeatures.length} features.</p>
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
                <CardDescription>Review the performance of your trained model.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                    <div className="p-4 rounded-lg bg-card border">
                        <p className="text-sm text-muted-foreground">Accuracy</p>
                        <p className="text-2xl font-bold">94.2%</p>
                    </div>
                    <div className="p-4 rounded-lg bg-card border">
                        <p className="text-sm text-muted-foreground">Precision</p>
                        <p className="text-2xl font-bold">95.1%</p>
                    </div>
                    <div className="p-4 rounded-lg bg-card border">
                        <p className="text-sm text-muted-foreground">Recall</p>
                        <p className="text-2xl font-bold">93.5%</p>
                    </div>
                    <div className="p-4 rounded-lg bg-card border">
                        <p className="text-sm text-muted-foreground">F1 Score</p>
                        <p className="text-2xl font-bold">94.3%</p>
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <ConfusionMatrix />
                    <RocCurveChart />
                </div>
                 <Button onClick={() => { setIsTrained(false); setTrainingProgress(0); setSelectedAlgorithm(null); setActiveTab('data-prep'); }}>Build Another Model</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
