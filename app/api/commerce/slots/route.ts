import { listSlots } from "@/modules/booking/application/list-slots"

export const runtime = "nodejs"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const slug = url.searchParams.get("slug") ?? ""
  const day = url.searchParams.get("day") ?? ""
  if (!slug || !day) {
    return Response.json({ ok: false, error: "Falten dades." }, { status: 400 })
  }
  const slots = await listSlots(slug, day)
  return Response.json({ ok: true, slots })
}
