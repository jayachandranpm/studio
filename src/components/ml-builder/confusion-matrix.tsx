import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export type ConfusionMatrixData = {
  labels: [string, string];
  values: [[number, number], [number, number]];
};

type ConfusionMatrixProps = {
  data: ConfusionMatrixData;
};

export default function ConfusionMatrix({ data }: ConfusionMatrixProps) {
  const { labels, values } = data;
  const [tn, fp] = values[0];
  const [fn, tp] = values[1];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Confusion Matrix</CardTitle>
        <CardDescription>Performance on the test dataset.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center">
            <div className="flex items-end">
                <span className="transform -rotate-90 origin-bottom-left -translate-x-4 translate-y-2 text-sm font-medium text-muted-foreground">Predicted</span>
                <div className="grid grid-cols-2 gap-1 text-center text-sm font-medium">
                    <div className="p-2 col-start-2">Actual: {labels[0]}</div>
                    <div className="p-2">Actual: {labels[1]}</div>
                    <div className="flex items-center justify-center h-20 w-20 bg-green-500/10 text-green-800 dark:text-green-300 rounded-lg border border-green-500/20">
                        <div className="text-center">
                            <div className="font-bold text-xl">{tn}</div>
                            <div className="text-xs">True Negative</div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center h-20 w-20 bg-red-500/10 text-red-800 dark:text-red-300 rounded-lg border border-red-500/20">
                         <div className="text-center">
                            <div className="font-bold text-xl">{fp}</div>
                            <div className="text-xs">False Positive</div>
                        </div>
                    </div>
                     <div className="p-2 self-center">{labels[0]}</div>

                    <div className="flex items-center justify-center h-20 w-20 bg-red-500/10 text-red-800 dark:text-red-300 rounded-lg border border-red-500/20">
                        <div className="text-center">
                            <div className="font-bold text-xl">{fn}</div>
                            <div className="text-xs">False Negative</div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center h-20 w-20 bg-green-500/10 text-green-800 dark:text-green-300 rounded-lg border border-green-500/20">
                        <div className="text-center">
                            <div className="font-bold text-xl">{tp}</div>
                            <div className="text-xs">True Positive</div>
                        </div>
                    </div>
                    <div className="p-2 self-center">{labels[1]}</div>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
