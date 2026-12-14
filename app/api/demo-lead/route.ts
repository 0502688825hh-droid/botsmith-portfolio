import { handleDemoLead } from "@/lib/demoLead";
import { clientIp } from "@/lib/clientIp";

export async function POST(request: Request) {
  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  const result = await handleDemoLead(body, clientIp(request));
  return Response.json(result.body, { status: result.status });
}
