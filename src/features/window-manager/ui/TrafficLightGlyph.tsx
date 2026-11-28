type Glyph = 'close' | 'minimize' | 'maximize' | 'restore';

const paths: Record<Glyph, string> = {
  close: 'M2.5 2.5l5 5M7.5 2.5l-5 5',
  minimize: 'M2 5h6',
  maximize: 'M2.6 7.4V3.8l3.6 3.6zM7.4 2.6v3.6L3.8 2.6z',
  restore: 'M5 5V1.6L1.6 5zM5 5v3.4L8.4 5z',
};

/** Значок на кнопке окна, как в macOS: виден при наведении на группу кнопок. */
export function TrafficLightGlyph({ glyph }: { glyph: Glyph }) {
  const isFilled = glyph === 'maximize' || glyph === 'restore';
  return (
    <svg className="l-glyph" viewBox="0 0 10 10" aria-hidden="true">
      <path
        d={paths[glyph]}
        fill={isFilled ? 'currentColor' : 'none'}
        stroke={isFilled ? 'none' : 'currentColor'}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
