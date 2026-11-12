import Container from '@/components/common/Container';

export default function EnquiryFormLoader() {
  return (
    <div className="space-y-4">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-12 animate-pulse bg-beige/60" />
      ))}
    </div>
  );
}
