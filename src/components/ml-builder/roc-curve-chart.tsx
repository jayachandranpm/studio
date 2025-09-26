"use client";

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
import { rocCurveData } from '@/lib/data';

export default function RocCurveChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>ROC Curve</CardTitle>
        <CardDescription>Area Under Curve (AUC): 0.96</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={rocCurveData}
              margin={{ top: 5, right: 20, left: -10, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="fpr" 
                type="number" 
                label={{ value: 'False Positive Rate', position: 'insideBottom', offset: -10 }} 
                stroke="#888888"
                fontSize={12}
              />
              <YAxis 
                dataKey="tpr" 
                type="number" 
                label={{ value: 'True Positive Rate', angle: -90, position: 'insideLeft' }} 
                stroke="#888888"
                fontSize={12}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                }}
              />
              <Legend verticalAlign="top" height={36}/>
              <Line
                dataKey="tpr"
                name="ROC"
                type="monotone"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={false}
                data={rocCurveData.filter(d => d.name === 'ROC')}
              />
              <Line
                dataKey="tpr"
                name="Baseline"
                strokeDasharray="5 5"
                stroke="hsl(var(--muted-foreground))"
                strokeWidth={2}
                dot={false}
                data={rocCurveData.filter(d => d.name === 'Baseline')}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
