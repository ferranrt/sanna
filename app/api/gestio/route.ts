import {
  createFirstStaff,
  getCurrentStaff,
  loginStaff,
  logoutStaff,
  staffCount,
} from "@/modules/accounts/infrastructure/session-repo"
import {
  getAdminDashboard,
  listAdminBookings,
  listAdminOrders,
  listAdminProducts,
  listGiftCards,
  listPendingReviews,
  listWeeklyHours,
  moderateReview,
  replaceWeeklyHours,
  updateAdminProduct,
  updateOrderStatus,
  updateSettings,
  getSettings,
} from "@/modules/admin/infrastructure/admin-repo"

export const runtime = "nodejs"

async function requireStaff() {
  const staff = await getCurrentStaff()
  if (!staff) {
    throw new Error("Cal entrar al panell.")
  }
  return staff
}

export async function GET() {
  try {
    const staff = await getCurrentStaff()
    if (!staff) {
      return Response.json({
        ok: true,
        staff: null,
        needsSetup: (await staffCount()) === 0,
      })
    }
    const [dashboard, products, orders, bookings, reviews, hours, gifts, settings] =
      await Promise.all([
        getAdminDashboard(),
        listAdminProducts(),
        listAdminOrders(),
        listAdminBookings(),
        listPendingReviews(),
        listWeeklyHours(),
        listGiftCards(),
        getSettings(),
      ])
    return Response.json({
      ok: true,
      staff,
      dashboard,
      products,
      orders,
      bookings,
      reviews,
      hours,
      gifts,
      settings,
    })
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "No s'ha pogut carregar el panell.",
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>
    const action = String(body.action ?? "")
    if (action === "setup") {
      await createFirstStaff({
        email: String(body.email ?? ""),
        name: String(body.name ?? ""),
        password: String(body.password ?? ""),
      })
      return Response.json({ ok: true })
    }
    if (action === "login") {
      await loginStaff(String(body.email ?? ""), String(body.password ?? ""))
      return Response.json({ ok: true })
    }
    if (action === "logout") {
      await logoutStaff()
      return Response.json({ ok: true })
    }

    await requireStaff()
    if (action === "product") {
      await updateAdminProduct({
        id: Number(body.id),
        priceCents: Number(body.priceCents),
        salePriceCents:
          body.salePriceCents === "" || body.salePriceCents == null
            ? null
            : Number(body.salePriceCents),
        stock: body.stock == null || body.stock === "" ? null : Number(body.stock),
        published: Boolean(body.published),
      })
    } else if (action === "order") {
      await updateOrderStatus(String(body.publicId), String(body.status))
    } else if (action === "review") {
      await moderateReview(
        Number(body.id),
        body.status === "approved" ? "approved" : "rejected"
      )
    } else if (action === "hours") {
      await replaceWeeklyHours(
        (body.hours as { weekday: number; opensAt: string; closesAt: string }[]) ?? []
      )
    } else if (action === "settings") {
      await updateSettings({
        shippingCents: Number(body.shippingCents),
        holdMinutes: Number(body.holdMinutes),
        cancelHours: Number(body.cancelHours),
      })
    }
    return Response.json({ ok: true })
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "No s'ha pogut desar.",
      },
      { status: 400 }
    )
  }
}
