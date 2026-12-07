import { ImageResponse } from 'next/og';
import site from '@/site.config.json';

// The share image of every page that sets none (Calque's check: no share image). Replace it with your own picture
// in Calque's page settings, or edit this file.
export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 80, background: '#ffffff', color: '#111111' }}>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
        <div style={{ fontSize: 36, marginTop: 20, color: '#555555' }}>{site.description}</div>
      </div>
    ),
    size,
  );
}
