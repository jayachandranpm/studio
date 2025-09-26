import PageHeader from "@/components/page-header";
import DataUploader from "@/components/data/data-uploader";

export default function DataPage() {
  return (
    <>
      <PageHeader
        title="Data Management"
        description="Upload, preview, and analyze your datasets."
      />
      <DataUploader />
    </>
  );
}
