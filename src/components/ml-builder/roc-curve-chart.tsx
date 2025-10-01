'use client';

import {
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

type RocPoint = {
    fpr: number;
    tpr: number;
    name: 'ROC' | 'Baseline';
};

export type RocCurveData = {
    auc: number;
    points: RocPoint[];
};

type RocCurveChartProps = {
    data: RocCurveData;
};

export default function RocCurveChart({ data }: RocCurveChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>ROC Curve</CardTitle>
        <CardDescription>Area Under Curve (AUC): {data.auc.toFixed(2)}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[250px]">
          <ChartContainer config={{}} className="w-full h-full">
            <LineChart
              accessibilityLayer
              data={data.points}
              margin={{ top: 5, right: 20, left: -10, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="fpr" 
                type="number" 
                domain={[0, 1]}
                label={{ value: 'False Positive Rate', position: 'insideBottom', offset: -10 }} 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                dataKey="tpr" 
                type="number"
                domain={[0, 1]}
                label={{ value: 'True Positive Rate', angle: -90, position: 'insideLeft' }} 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip
                content={<ChartTooltipContent />}
              />
              <Legend verticalAlign="top" height={36}/>
              <Line
                dataKey="tpr"
                name="ROC"
                type="monotone"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={false}
              />
              <Line
                name="Baseline"
                dataKey="fpr"
                strokeDasharray="5 5"
                stroke="hsl(var(--muted-foreground))"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
