import DocumentPreview from '../DocumentPreview';

export default function DocumentPreviewExample() {
  return (
    <div className="p-6 space-y-4">
      <DocumentPreview
        fileName="Annual_Report_2024.pdf"
        fileSize="2.4 MB"
        fileType="pdf"
        onRemove={() => console.log('Remove PDF clicked')}
      />
      <DocumentPreview
        fileName="scanned_document.jpg"
        fileSize="1.8 MB"
        fileType="image"
        onRemove={() => console.log('Remove image clicked')}
      />
    </div>
  );
}
