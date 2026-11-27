import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Echoes of Bathala - Vertical Multiplayer Stack';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0f3027 0%, #0b211b 50%, #1a4d3f 100%)',
          position: 'relative',
        }}
      >
        {/* Firefly decorations */}
        <div
          style={{
            position: 'absolute',
            top: '100px',
            left: '150px',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#b1ead3',
            opacity: 0.6,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '150px',
            right: '150px',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: '#a8e6cf',
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '130px',
            right: '300px',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#89c9e8',
            opacity: 0.6,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '180px',
            left: '200px',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: '#c8b5d8',
            opacity: 0.5,
          }}
        />

        {/* Main content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          <h1
            style={{
              fontSize: '72px',
              fontWeight: 'bold',
              background: 'linear-gradient(90deg, #6eb6a6 0%, #a8e6cf 50%, #89c9e8 100%)',
              backgroundClip: 'text',
              color: 'transparent',
              margin: 0,
              padding: '0 60px',
            }}
          >
            Echoes of Bathala
          </h1>
          <p
            style={{
              fontSize: '36px',
              color: '#b1ead3',
              margin: '30px 0 60px 0',
            }}
          >
            Vertical Multiplayer Stack
          </p>
          <p
            style={{
              fontSize: '24px',
              color: '#8ca89f',
              margin: 0,
              maxWidth: '800px',
              lineHeight: 1.4,
            }}
          >
            Eliminating Multiplayer R&D Risk Through
          </p>
          <p
            style={{
              fontSize: '24px',
              color: '#8ca89f',
              margin: '10px 0 0 0',
            }}
          >
            Open-Core Bare-Metal C# Innovation
          </p>
        </div>

        {/* Bottom accent line */}
        <div
          style={{
            position: 'absolute',
            bottom: '130px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '400px',
            height: '3px',
            background: '#6eb6a6',
            opacity: 0.5,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
