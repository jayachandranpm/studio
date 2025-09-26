import PageHeader from "@/components/page-header";
import ModelBuilderClient from "@/components/ml-builder/model-builder-client";

export default function BuildModelPage() {
  return (
    <>
      <PageHeader
        title="No-Code ML Builder"
        description="Visually build, train, and evaluate machine learning models."
      />
      <ModelBuilderClient />
    </>
  );
}
