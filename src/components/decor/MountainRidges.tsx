import React from "react";

interface MountainRidgesProps {
  className?: string;
}

/**
 * MountainRidges - Paysage monochrome d'Ourika
 * Ciel (#C9DCDC), lune pâle (#F3EDE2, 85%) et 5 couches de crêtes montagneuses
 * (#9DBEC1 → #6E9EA4 → #3F7B85 → #1C5E69 → #0B3F49)
 */
export function MountainRidges({ className = "" }: MountainRidgesProps) {
  // Génération déterministe des 5 crêtes montagneuses
  const ridges = [
    {
      color: "#9DBEC1",
      baseY: 230,
      amplitude: 55,
      frequency: 0.004,
      phase: 0.6,
    },
    {
      color: "#6E9EA4",
      baseY: 290,
      amplitude: 50,
      frequency: 0.0055,
      phase: 1.8,
    },
    {
      color: "#3F7B85",
      baseY: 350,
      amplitude: 45,
      frequency: 0.007,
      phase: 3.2,
    },
    {
      color: "#1C5E69",
      baseY: 410,
      amplitude: 40,
      frequency: 0.009,
      phase: 4.5,
    },
    {
      color: "#0B3F49",
      baseY: 465,
      amplitude: 35,
      frequency: 0.011,
      phase: 5.9,
    },
  ];

  const width = 1440;
  const height = 520;

  const ridgePolygons = ridges.map(({ color, baseY, amplitude, frequency, phase }) => {
    const points: string[] = [`0,${height}`];
    const steps = 72;

    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * width;
      const t = x * frequency + phase;
      // Profil de crête déterministe avec crêtes aiguës via |sin|
      const y =
        baseY -
        amplitude * Math.abs(Math.sin(t)) -
        amplitude * 0.3 * Math.sin(2.3 * t + 0.4);

      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    points.push(`${width},${height}`);
    return { color, pointsString: points.join(" ") };
  });

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="block h-full w-full"
      >
        {/* Ciel Ourika */}
        <rect width={width} height={height} fill="#C9DCDC" />

        {/* Lune pâle */}
        <circle cx="1120" cy="115" r="46" fill="#F3EDE2" fillOpacity="0.85" />

        {/* 5 crêtes d'Ourika */}
        {ridgePolygons.map(({ color, pointsString }, idx) => (
          <polygon key={idx} points={pointsString} fill={color} />
        ))}
      </svg>
    </div>
  );
}
