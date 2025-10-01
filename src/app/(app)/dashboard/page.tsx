import PageHeader from '@/components/page-header';
import StatsCard from '@/components/dashboard/stats-card';
import { DollarSign, Users, BrainCircuit, BarChart, AlertTriangle } from 'lucide-react';
import TimeseriesChart from '@/components/dashboard/timeseries-chart';
import PerformanceChart from '@/components/dashboard/performance-chart';
import RecentModels from '@/components/dashboard/recent-models';
import { generateDashboardData } from '@/ai/flows/generate-dashboard-data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const iconMap = {
  'Total Revenue': DollarSign,
  'Active Users': Users,
  'Active Models': BrainCircuit,
  'Avg. Accuracy': BarChart,
};

export default async function DashboardPage() {
  let data;
  try {
    data = await generateDashboardData();
  } catch (error) {
    console.error('Failed to generate dashboard data:', error);
  }

  if (!data) {
    return (
      <>
        <PageHeader
          title="Dashboard"
          description="Welcome to your BI & Machine Learning hub."
        />
        <Card className="col-span-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="text-destructive" />
                    Error Loading Dashboard
                </CardTitle>
                 <CardDescription>
                    There was an error fetching the dashboard data from the AI. Please try refreshing the page.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className='text-sm text-muted-foreground'>If the problem persists, the AI service may be temporarily unavailable.</p>
            </CardContent>
        </Card>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Here's a summary of your key metrics and model activities."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {data.statsCards.map(stat => {
          const Icon = iconMap[stat.title as keyof typeof iconMap] || DollarSign;
          return (
             <StatsCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                icon={Icon}
                change={stat.change}
            />
          )
        })}
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-1 lg:col-span-4">
          <TimeseriesChart data={data.timeSeriesData} />
        </div>
        <div className="col-span-1 lg:col-span-3">
          <PerformanceChart data={data.modelPerformanceData} />
        </div>
      </div>
      <div className="mt-6">
        <RecentModels data={data.recentModelsData} />
      </div>
    </>
  );
}
