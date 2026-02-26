import React from "react";

/**
 * Embossed/Pressed logo using an alpha mask.
 * Use variant="raised" for light-on-dark headers, "pressed" for debossed look.
 */
export default function EmbossedLogo({
  src = "/psspl-logo.png",
  width = 220,
  height = 80,
  className = "h-10 md:h-11 w-auto",
  variant = "raised",
  darkness = 1, // 1..3 (3 = darkest)
}: {
  src?: string;
  width?: number;
  height?: number;
  className?: string;
  variant?: "raised" | "pressed";
  darkness?: 1 | 2 | 3;
}) {
  const uid = React.useId().replace(/:/g, "");
  const maskId = `mask-alpha-${uid}`;
  const filterId = `emboss-${uid}`;
  const gradId = `grad-dark-${uid}`;

  // Light direction
  const light = variant === "pressed"
    ? { x: 150, y: 150, z: 110 } // pressed: light bottom-right
    : { x: -120, y: -105, z: 120 }; // raised: light top-left

  // Gradient + shading strength by darkness level
  const palettes = {
    1: ["#7b7b7b", "#3f3f3f", "#8a8a8a"], // lighter, readable on dark bg
    2: ["#4a4a4a", "#242424", "#505050"],
    3: ["#2f2f2f", "#111111", "#3a3a3a"],
  } as const;
  const [g0, g1, g2] = palettes[darkness];

  const innerShadowColor =
    darkness === 3 ? "rgba(0,0,0,0.9)" : darkness === 2 ? "rgba(0,0,0,0.82)" : "rgba(0,0,0,0.75)";
  const specularConstant = darkness === 3 ? 0.35 : darkness === 2 ? 0.45 : 0.55;
  const specularExponent = darkness === 3 ? 18 : 20;
  const surfaceScale = darkness === 3 ? 4.2 : 3.6;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role="img"
      aria-label="Company logo"
    >
      <defs>
        {/* Force ALPHA mask (not luminance). React requires attribute form for hyphenated names */}
        <mask id={maskId} maskUnits="userSpaceOnUse" {...{ "mask-type": "alpha" }}>
          <image
            href={src}
            // Some engines still look for xlinkHref; harmless to add.
            xlinkHref={src as any}
            x="0"
            y="0"
            width={width}
            height={height}
            preserveAspectRatio="xMidYMid meet"
          />
        </mask>

        {/* Metallic-ish gradient fill */}
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={g0} />
          <stop offset="45%" stopColor={g1} />
          <stop offset="85%" stopColor={g2} />
        </linearGradient>

        {/* Emboss / inner shadow */}
        <filter id={filterId} filterUnits="userSpaceOnUse">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.0" result="a_blur" />
          <feSpecularLighting
            in="a_blur"
            surfaceScale={surfaceScale}
            specularConstant={specularConstant}
            specularExponent={specularExponent}
            lightingColor="#ffffff"
            result="spec"
          >
            <fePointLight x={light.x} y={light.y} z={light.z} />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specOut" />

          <feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="i_blur" />
          <feOffset
            dx={variant === "pressed" ? -1.1 : 1.1}
            dy={variant === "pressed" ? -1.1 : 1.1}
            result="i_off"
          />
          <feFlood floodColor={innerShadowColor} result="i_color" />
          <feComposite in="i_color" in2="i_off" operator="in" result="i_shadow" />
          <feMerge>
            <feMergeNode in="i_shadow" />
            <feMergeNode in="specOut" />
          </feMerge>
        </filter>
      </defs>

      {/* Masked, shaded fill */}
      <g mask={`url(#${maskId})`} filter={`url(#${filterId})`}>
        <rect x="0" y="0" width={width} height={height} fill={`url(#${gradId})`} />
      </g>
    </svg>
  );
}
