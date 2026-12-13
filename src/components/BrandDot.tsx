export default function BrandDot({ className }: { className?: string }) {
  return (
    <svg
      className={className ? `brand-dot ${className}` : 'brand-dot'}
      viewBox="702.2 76.6 13.7 18.7"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M715.693 84.7728C715.693 86.2696 710.848 95.0962 709.721 95.0962C708.718 95.0962 702.376 90.4977 702.376 89.1243C702.376 87.7509 706.481 76.8103 708.348 76.8103C709.845 76.8103 715.693 83.1525 715.693 84.7728Z" />
    </svg>
  );
}
