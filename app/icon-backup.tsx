import { ImageResponse } from 'next/og';

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: '#070B14',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          borderRadius: 8,
          border: '1.5px solid #4FD1C5',
          boxSizing: 'border-box',
          position: 'relative',
        }}
      >
        <svg
          viewBox="0 0 100 100"
          style={{
            width: '90%',
            height: '90%',
            display: 'block',
          }}
          fill="none"
        >
          {/* Outer hexagon */}
          <polygon
            points="50,15 82,32 82,68 50,85 18,68 18,32"
            stroke="#4FD1C5"
            strokeWidth="7"
            fill="none"
          />
          {/* Outer measurement ticks */}
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="#4FD1C5"
            strokeWidth="2"
            strokeDasharray="2 6"
            opacity="0.6"
          />
          {/* Inner containment circle */}
          <circle
            cx="50"
            cy="50"
            r="38"
            stroke="#B794F6"
            strokeWidth="1.5"
            strokeDasharray="1 3"
            opacity="0.4"
          />
          {/* Z Monogram */}
          <path
            d="M 33 34 H 67 L 33 66 H 67"
            stroke="#FFFFFF"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Middle I bar */}
          <line
            x1="50"
            y1="22"
            x2="50"
            y2="78"
            stroke="#4FD1C5"
            strokeWidth="9"
            strokeLinecap="round"
          />
          {/* Top/Bottom serif caps */}
          <line
            x1="40"
            y1="22"
            x2="60"
            y2="22"
            stroke="#4FD1C5"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <line
            x1="40"
            y1="78"
            x2="60"
            y2="78"
            stroke="#4FD1C5"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
