import PageHeader from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your account and application settings."
      />
       <Card>
        <CardHeader>
          <CardTitle>Under Construction</CardTitle>
          <CardDescription>This page is currently being developed.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Check back later for settings and configuration options!</p>
        </CardContent>
      </Card>
    </>
  );
}
