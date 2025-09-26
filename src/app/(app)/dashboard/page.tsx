import PageHeader from '@/components/page-header';
import StatsCard from '@/components/dashboard/stats-card';
import { DollarSign, Users, BrainCircuit, BarChart } from 'lucide-react';
import TimeseriesChart from '@/components/dashboard/timeseries-chart';
import PerformanceChart from '@/components/dashboard/performance-chart';
import RecentModels from '@/components/dashboard/recent-models';

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Welcome to your BI & Machine Learning hub."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value="$45,231.89"
          icon={DollarSign}
          change="+20.1% from last month"
        />
        <StatsCard
          title="Active Users"
          value="2,350"
          icon={Users}
          change="+180.1% from last month"
        />
        <StatsCard
          title="Active Models"
          value="12"
          icon={BrainCircuit}
          change="+2 since last week"
        />
        <StatsCard
          title="Avg. Accuracy"
          value="91.7%"
          icon={BarChart}
          change="vs 90.5% last month"
        />
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-1 lg:col-span-4">
          <TimeseriesChart />
        </div>
        <div className="col-span-1 lg:col-span-3">
          <PerformanceChart />
        </div>
      </div>
      <div className="mt-8">
        <RecentModels />
      </div>
    </>
  );
}
