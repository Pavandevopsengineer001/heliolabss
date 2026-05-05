export default function Loading() {
  return (
    <div className="container flex min-h-[60vh] items-center justify-center py-16">
      <div className="text-center">
        <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-gray-neutral border-t-primary" />
        <p className="font-bold text-text-primary">Loading HelioLabs...</p>
      </div>
    </div>
  );
}
