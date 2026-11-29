interface WaveLayer {
  path: string;
  fill: string;
  animationClass: string;
}

interface WaveDividerProps {
  viewBox: string;
  height: number;
  layers: WaveLayer[];
  className?: string;
}

/**
 * Multi-layered animated SVG wave transition placed between page sections.
 */
export default function WaveDivider({
  viewBox,
  height,
  layers,
  className = '',
}: WaveDividerProps) {
  return (
    <div className={`absolute bottom-0 left-0 w-full pointer-events-none ${className}`} aria-hidden="true">
      {layers.map((layer, index) => (
        <svg
          key={index}
          className={`${layer.animationClass} block w-full`}
          viewBox={viewBox}
          preserveAspectRatio="none"
          style={{
            height: `${height}px`,
            marginTop: index > 0 ? `-${height}px` : undefined,
          }}
        >
          <path d={layer.path} fill={layer.fill} />
        </svg>
      ))}
    </div>
  );
}

