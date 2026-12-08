import { useLayoutEffect, type ReactNode } from 'react';

// The prerender (scripts/prerender.mjs, a headless Chrome) saves the page as React first draws it,
// before any effect has measured or changed it, so the saved markup is exactly what hydration
// expects. The outermost layout effect runs once the first commit is in, after every child's.
// Adjacent text nodes (`© {year} Brand`) get an empty comment between them, as React's own server
// render does, or the HTML parser would merge them and hydration would mismatch.
//
// Wire it in src/main.tsx:
//
//   const app = (
//     <StrictMode>
//       <HelmetProvider>
//         <BrowserRouter>
//           <FirstRender><App /></FirstRender>
//         </BrowserRouter>
//       </HelmetProvider>
//     </StrictMode>
//   );
//   const root = document.getElementById('root')!;
//   // Hydrate pages the prerender wrote (it marks #root data-prerendered), so the headline painted
//   // from the HTML stays the same element and the largest paint isn't pushed back to when the
//   // JavaScript arrives. The dev server's empty shell is drawn fresh.
//   if (root.hasAttribute('data-prerendered')) {
//     hydrateRoot(root, app, {
//       onRecoverableError: (error, info) => console.error('[hydrate]', error, info?.componentStack ?? ''),
//     });
//   } else {
//     createRoot(root).render(app);
//   }
export function FirstRender({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const w = window as unknown as { __FIRST_RENDER__?: string };
    // Only the prerender's automated browser needs the copy.
    if (!navigator.webdriver || w.__FIRST_RENDER__ !== undefined) return;
    // Copied into a detached document: a copy made in this page would fetch every image in it, lazy
    // or hidden, which automated checks (Lighthouse) then count as page weight.
    const doc = document.implementation.createHTMLDocument('');
    const copy = doc.importNode(document.getElementById('root')!, true) as HTMLElement;
    const walker = doc.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
    const texts: Text[] = [];
    while (walker.nextNode()) texts.push(walker.currentNode as Text);
    for (const t of texts) {
      if (t.nextSibling?.nodeType === Node.TEXT_NODE) t.after(doc.createComment(' '));
    }
    w.__FIRST_RENDER__ = copy.innerHTML;
  }, []);
  return <>{children}</>;
}
