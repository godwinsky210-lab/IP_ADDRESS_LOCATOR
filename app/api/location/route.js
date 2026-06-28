import { getIPLocation } from "@/services/location";

const IPV4_RE = /^(\d{1,3}\.){3}\d{1,3}$/;

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const ip = searchParams.get("ip");

  if (!ip) {
    return Response.json({ error: "IP address is required" }, { status: 400 });
  }

  if (!IPV4_RE.test(ip)) {
    return Response.json({ error: "Invalid IP address format" }, { status: 400 });
  }

  const parts = ip.split(".").map(Number);
  if (parts.some((p) => p < 0 || p > 255)) {
    return Response.json({ error: "IP address out of range" }, { status: 400 });
  }

  try {
    const location = await getIPLocation(ip);
    if (location.bogon || location.error) {
      return Response.json({ error: location.error || "Invalid or reserved IP address" }, { status: 404 });
    }
    return Response.json(location);
  } catch {
    return Response.json({ error: "Failed to lookup IP address" }, { status: 500 });
  }
}
