export interface HemicyclePartyInput {
  id: string;
  shortName: string;
  seats: number;
  color: string;
  spectrumOrder: number;
}

export interface HemicycleSeatPoint {
  index: number;
  x: number;
  y: number;
  angleDeg: number;
  partyId: string;
  partyShortName: string;
  color: string;
}

export interface HemicycleLayout {
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  seatRadius: number;
  seats: HemicycleSeatPoint[];
  majorityLine: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    labelX: number;
    labelY: number;
  };
}

function buildMajorityLine(
  centerX: number,
  centerY: number,
  innerRadius: number,
  outerRadius: number,
  totalSeats: number,
  majoritySeats?: number
) {
  const ratio =
    totalSeats > 0 && typeof majoritySeats === 'number' && majoritySeats > 0
      ? Math.min(1, Math.max(0, majoritySeats / totalSeats))
      : 0.5;
  const angleDeg = 180 - ratio * 180;
  const rad = (angleDeg * Math.PI) / 180;
  const rInner = Math.max(16, innerRadius - 14);
  const rOuter = outerRadius + 14;
  const rLabel = outerRadius + 24;

  return {
    x1: Number((centerX + rInner * Math.cos(rad)).toFixed(2)),
    y1: Number((centerY - rInner * Math.sin(rad)).toFixed(2)),
    x2: Number((centerX + rOuter * Math.cos(rad)).toFixed(2)),
    y2: Number((centerY - rOuter * Math.sin(rad)).toFixed(2)),
    labelX: Number((centerX + rLabel * Math.cos(rad)).toFixed(2)),
    labelY: Number((centerY - rLabel * Math.sin(rad)).toFixed(2)),
  };
}

/**
 * Pure deterministic semicircular parliament hemicycle layout generator.
 * Arranges `totalSeats` seats across concentric semicircular rows from left (180deg)
 * to right (0deg) and assigns parties strictly by `spectrumOrder` ascending.
 */
export function generateHemicycleLayout(
  parties: HemicyclePartyInput[],
  options: {
    width?: number;
    height?: number;
    rows?: number;
    innerRadius?: number;
    outerRadius?: number;
    majoritySeats?: number;
  } = {}
): HemicycleLayout {
  const width = options.width ?? 640;
  const height = options.height ?? 360;
  const centerX = width / 2;
  const centerY = height - 22;
  const innerRadius = options.innerRadius ?? 116;
  const outerRadius = options.outerRadius ?? 284;

  const sortedParties = [...parties]
    .filter((p) => p.seats > 0)
    .sort((a, b) => a.spectrumOrder - b.spectrumOrder);

  const totalSeats = sortedParties.reduce((acc, p) => acc + p.seats, 0);
  const majorityLine = buildMajorityLine(
    centerX,
    centerY,
    innerRadius,
    outerRadius,
    totalSeats,
    options.majoritySeats
  );

  if (totalSeats === 0) {
    return {
      width,
      height,
      centerX,
      centerY,
      seatRadius: 5,
      seats: [],
      majorityLine,
    };
  }

  const requestedRows = options.rows ?? (totalSeats >= 250 ? 9 : totalSeats >= 120 ? 7 : 5);
  const rows = Math.max(1, Math.min(requestedRows, totalSeats));

  // Distribute seats proportionally to each concentric row's arc radius
  const radii: number[] = [];
  for (let r = 0; r < rows; r++) {
    const t = rows === 1 ? 0.5 : r / (rows - 1);
    radii.push(innerRadius + t * (outerRadius - innerRadius));
  }
  const sumRadii = radii.reduce((acc, rad) => acc + rad, 0);

  const rawCounts = radii.map((rad) => (rad / sumRadii) * totalSeats);
  const rowCounts = rawCounts.map((c) => Math.max(1, Math.floor(c)));
  let assigned = rowCounts.reduce((acc, n) => acc + n, 0);

  const remainders = rawCounts
    .map((c, idx) => ({ idx, frac: c - Math.floor(c) }))
    .sort((a, b) => b.frac - a.frac);

  let remIdx = 0;
  while (assigned < totalSeats) {
    rowCounts[remainders[remIdx % remainders.length].idx] += 1;
    assigned += 1;
    remIdx += 1;
  }
  while (assigned > totalSeats) {
    let reduced = false;
    for (let i = rowCounts.length - 1; i >= 0 && assigned > totalSeats; i--) {
      if (rowCounts[i] > 1) {
        rowCounts[i] -= 1;
        assigned -= 1;
        reduced = true;
      }
    }
    if (!reduced) break;
  }

  const rawPoints: { x: number; y: number; angleDeg: number; radius: number }[] = [];
  const startAngleDeg = 178.5;
  const endAngleDeg = 1.5;

  for (let r = 0; r < rows; r++) {
    const count = rowCounts[r];
    const radius = radii[r];
    for (let i = 0; i < count; i++) {
      const frac = count === 1 ? 0.5 : i / (count - 1);
      const angleDeg = startAngleDeg - frac * (startAngleDeg - endAngleDeg);
      const rad = (angleDeg * Math.PI) / 180;
      const x = Number((centerX + radius * Math.cos(rad)).toFixed(2));
      const y = Number((centerY - radius * Math.sin(rad)).toFixed(2));
      rawPoints.push({ x, y, angleDeg, radius });
    }
  }

  rawPoints.sort((a, b) => {
    if (Math.abs(b.angleDeg - a.angleDeg) > 0.001) {
      return b.angleDeg - a.angleDeg;
    }
    return a.radius - b.radius;
  });

  const flatParties: HemicyclePartyInput[] = [];
  for (const party of sortedParties) {
    for (let i = 0; i < party.seats; i++) {
      flatParties.push(party);
    }
  }

  const rowSpacing = rows > 1 ? (outerRadius - innerRadius) / (rows - 1) : 18;
  const seatRadius = Number(Math.max(3.5, Math.min(7.5, rowSpacing * 0.34)).toFixed(2));

  const seats: HemicycleSeatPoint[] = rawPoints.map((pt, index) => {
    const party = flatParties[index];
    return {
      index,
      x: pt.x,
      y: pt.y,
      angleDeg: Number(pt.angleDeg.toFixed(2)),
      partyId: party.id,
      partyShortName: party.shortName,
      color: party.color,
    };
  });

  return {
    width,
    height,
    centerX,
    centerY,
    seatRadius,
    seats,
    majorityLine,
  };
}
