import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getReviewInvite } from "@/modules/reviews/application/reviews"
import { ReviewForm } from "@/modules/reviews/ui/review-form"
import { Alert, AlertDescription, AlertTitle } from "@/shared/ui/alert"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"

export const metadata: Metadata = {
  title: "Valorar la compra",
  robots: { index: false, follow: false },
}

export default async function ReviewInvitePage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = await params
  const invite = await getReviewInvite(token)
  if (!invite) {
    notFound()
  }

  return (
    <div className="container-sanna py-12">
      <Card className="mx-auto max-w-xl">
        <CardHeader>
          <CardTitle className="text-4xl">Valora {invite.productName}</CardTitle>
          <CardDescription>
            Aquest enllaç només es pot fer servir una vegada.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {invite.used ? (
            <Alert>
              <AlertTitle>Valoració enviada</AlertTitle>
              <AlertDescription>
                Aquesta compra ja s&apos;ha valorat. Gràcies per la teva opinió.
              </AlertDescription>
            </Alert>
          ) : (
            <ReviewForm token={token} defaultName={invite.authorName} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
