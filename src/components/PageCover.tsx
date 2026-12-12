// The page-transition cover (a sand panel with the wordmark). It is in the server HTML so that, when a
// page is reached from an internal link, it already covers the page at first paint: HeadScript sets
// html.pt-in before the body draws, and the version's pt.js lifts it once the page is ready. When it was
// created by script instead, the new page showed for a moment before the cover appeared (2026-12-07).
export default function PageCover({ wordmark }: { wordmark: string }) {
  return (
    <div className="pt" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={wordmark} alt="" data-decorative />
    </div>
  );
}
