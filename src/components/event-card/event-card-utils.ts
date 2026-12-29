export function getEventLocation(location?: string | null, borough?: string) {
  const raw = location?.trim();
  if (!raw || !/[^,\s]/.test(raw)) return;

  // Permits can list landmarks and closures, not necessarily in parade order.
  const parts = raw.split(",");
  let label = raw;
  let mapLocation = raw;
  for (const part of parts) {
    const segment = part.trim().replace(/\s+/g, " ");
    const match = segment.match(/^(.+?) between (.+?) and (.+)$/i);
    if (!match) continue;

    const [, street, from, to] = match;
    label = `${street} between ${from} and ${to}`;
    mapLocation = `${street} & ${from}`;
    break;
  }

  return {
    label,
    mapQuery: [mapLocation, borough?.trim()].filter(Boolean).join(", "),
    fullLocation: parts.length > 1 && label !== raw ? raw : undefined,
  };
}

export const boroughBadgeStyle = (borough: string) => {
  const boroughNormalized = borough.toLowerCase();

  switch(boroughNormalized) {
    case "staten island":
      return "bg-blue-50 text-blue-700"
    case "manhattan":
      return "bg-red-50 text-red-700"
    case "bronx":
      return "bg-green-50 text-green-700"
    case "queens":
      return "bg-purple-50 text-purple-700"
    case "brooklyn":
      return "bg-orange-50 text-orange-700"
  }
}
