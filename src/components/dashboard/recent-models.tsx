import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

type RecentModelsProps = {
    data: {
        name: string;
        algorithm: string;
        accuracy: number;
        date: string;
    }[];
};

export default function RecentModels({ data }: RecentModelsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Models</CardTitle>
        <CardDescription>An overview of your most recently trained models.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Model Name</TableHead>
              <TableHead>Algorithm</TableHead>
              <TableHead className="text-right">Accuracy</TableHead>
              <TableHead className="text-right">Date Trained</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((model) => (
              <TableRow key={model.name}>
                <TableCell className="font-medium">{model.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{model.algorithm}</Badge>
                </TableCell>
                <TableCell className="text-right">{model.accuracy}%</TableCell>
                <TableCell className="text-right">{new Date(model.date).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
