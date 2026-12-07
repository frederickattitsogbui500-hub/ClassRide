export interface CommuteEstimateResponse {
  route_name: string;
  scheduled_travel_min: number;
  delay_min: number;
  buffer_min: number;
  recommended_leave_offset_min: number;
  source: string;
}

/**
 * Ask the ClassRide backend for a commute estimate. Safe to call from
 * anywhere: a short 3-second timeout and any failure (offline, no backend
 * running, GitHub Pages demo) falls back to the local v1 schedule math in
 * src/lib/time.ts, so the app keeps working with no backend at all.
 * Not wired into any screen yet — Home still uses the local math.
 */
export async function fetchCommuteEstimate(
  baseUrl: string,
  travelMin: number,
  bufferMin: number,
  routeName = 'Brampton -> Progress Campus',
): Promise<CommuteEstimateResponse> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);

  try {
    const params = new URLSearchParams({
      travel_min: String(travelMin),
      buffer_min: String(bufferMin),
      route_name: routeName,
    });
    const res = await fetch(`${baseUrl}/api/v2/commute-estimate?${params}`, {
      signal: controller.signal,
    });
    if (!res.ok) throw new Error('Backend request failed');
    return (await res.json()) as CommuteEstimateResponse;
  } catch {
    return {
      route_name: routeName,
      scheduled_travel_min: travelMin,
      delay_min: 0,
      buffer_min: bufferMin,
      recommended_leave_offset_min: travelMin + bufferMin,
      source: 'local-offline-fallback',
    };
  } finally {
    clearTimeout(timeout);
  }
}
