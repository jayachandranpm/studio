"use client";

import { useState } from "react";
import { Upload, Bot, FileCheck2, Loader2, FileWarning } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { analyzeData } from "@/ai/flows/ai-data-analysis";
import { sampleDataset } from "@/lib/data";

type Dataset = {
  name: string;
  columns: string[];
  rows: Record<string, any>[];
};

export default function DataUploader() {
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setDataset(sampleDataset);
      setIsUploading(false);
      setAnalysisResult(null);
      toast({
        title: "Success!",
        description: "Sample dataset 'customer_churn.csv' loaded.",
      });
    }, 1500);
  };

  const handleAiAnalysis = async () => {
    if (!dataset) return;
    setIsAnalyzing(true);
    setAnalysisResult(null);
    try {
      // Convert a sample of the dataset to CSV string for the AI
      const csvHeader = dataset.columns.join(',');
      const csvRows = dataset.rows.slice(0, 50).map(row => 
        dataset.columns.map(col => `"${row[col]}"`).join(',')
      );
      const csvString = [csvHeader, ...csvRows].join('\n');
      
      const result = await analyzeData({ dataset: csvString });
      setAnalysisResult(result.analysis);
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

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Data Preview</CardTitle>
              <CardDescription>
                {dataset ? `Showing first 10 rows of ${dataset.name}` : "Upload a file to see a preview."}
              </CardDescription>
            </div>
             <Button onClick={handleFileUpload} disabled={isUploading}>
              {isUploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Load Sample Data
                </>
              )}
            </Button>
          </CardHeader>
          <CardContent>
            {dataset ? (
              <ScrollArea className="h-[450px] w-full rounded-md border">
                <Table>
                  <TableHeader className="sticky top-0 bg-card">
                    <TableRow>
                      {dataset.columns.map((col) => (
                        <TableHead key={col}>{col}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dataset.rows.map((row, rowIndex) => (
                      <TableRow key={rowIndex}>
                        {dataset.columns.map((col, colIndex) => (
                          <TableCell key={`${rowIndex}-${colIndex}`}>{String(row[col])}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            ) : (
              <div className="flex h-[450px] flex-col items-center justify-center rounded-lg border-2 border-dashed">
                <FileWarning className="mb-4 h-16 w-16 text-muted-foreground" />
                <h3 className="text-lg font-semibold">No data loaded</h3>
                <p className="text-sm text-muted-foreground">Click 'Load Sample Data' to get started.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <div>
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              AI Data Analysis
            </CardTitle>
            <CardDescription>Get automated insights about your dataset.</CardDescription>
          </CardHeader>
          <CardContent>
            {analysisResult ? (
              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2"><FileCheck2 className="text-green-500"/>Analysis Complete</h4>
                <ScrollArea className="h-[300px]">
                  <p className="text-sm whitespace-pre-wrap">{analysisResult}</p>
                </ScrollArea>
                <Button onClick={handleAiAnalysis} disabled={isAnalyzing || !dataset} className="w-full">
                  {isAnalyzing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Re-analyze
                </Button>
              </div>
            ) : (
               <div className="flex flex-col items-center justify-center text-center h-[350px] space-y-2">
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">AI is analyzing your data...</p>
                  </>
                ) : (
                  <>
                    <p className="text-sm text-muted-foreground">
                      Click the button to let our AI provide key trends and insights from your data.
                    </p>
                    <Button onClick={handleAiAnalysis} disabled={isAnalyzing || !dataset} className="w-full">
                      {isAnalyzing ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Bot className="mr-2 h-4 w-4" />
                      )}
                      Analyze with AI
                    </Button>
                  </>
                )}
               </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
