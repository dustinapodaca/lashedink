// Sends the contact form to Netlify Forms (2026-12-07). Used by every version's contact page script.
// The form is declared in public/__forms.html; field names here must match it. Netlify takes one
// file per field and 8 MB per submission, so up to three photos go up as photo1 to photo3, each
// shrunk to at most 1600px on the long side as a JPEG first (phone photos are often 3 to 5 MB).
// On localhost there is no Netlify to receive it, so the send is simulated.

const MAX_PHOTOS = 3;
const MAX_SIDE = 1600;

async function shrink(file: File): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close();
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/jpeg', 0.82));
    return blob ?? file;
  } catch {
    return file; // a format the browser can't decode (some HEIC): send the original
  }
}

export async function submitContact(form: HTMLFormElement, version: string): Promise<boolean> {
  const data = new FormData();
  data.append('form-name', 'contact');
  data.append('version', version);
  for (const field of ['name', 'email', 'phone', 'service', 'skin', 'message']) {
    const el = form.elements.namedItem(field) as RadioNodeList | HTMLInputElement | null;
    data.append(field, el && 'value' in el ? String(el.value || '') : '');
  }
  const input = form.querySelector<HTMLInputElement>('input[type=file]');
  const files = Array.from(input?.files ?? []).slice(0, MAX_PHOTOS);
  for (let i = 0; i < files.length; i++) {
    const blob = await shrink(files[i]);
    const name = files[i].name.replace(/\.[^.]+$/, '') + '.jpg';
    data.append(`photo${i + 1}`, blob, name);
  }

  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    console.info('[contact] localhost: not sent. Netlify Forms receives this once deployed.', Object.fromEntries(data));
    await new Promise((r) => setTimeout(r, 700));
    return true;
  }
  try {
    const res = await fetch('/__forms.html', { method: 'POST', body: data });
    return res.ok;
  } catch {
    return false;
  }
}
