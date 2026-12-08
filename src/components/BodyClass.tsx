// Sets the page's body class before first paint (the root layout owns <body>, and the
// prototypes style pages by body class, e.g. "home" and "dark").
export default function BodyClass({ name }: { name: string }) {
  return <script dangerouslySetInnerHTML={{ __html: `document.body.className=${JSON.stringify(name)}` }} />;
}
