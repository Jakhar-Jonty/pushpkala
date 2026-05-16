"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function CommissionForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Public Commission Form</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-muted-foreground">
            This form will be embedded on your website for clients to request commissions. You can customize the fields
            and styling as needed.
          </p>

          <div className="bg-muted/30 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Form Preview:</h3>
            <p className="text-sm text-muted-foreground">
              The commission form will include fields for client information, project type, description, budget, and
              timeline. Submissions will appear in the "Commission Requests" tab.
            </p>
          </div>

          <div className="text-sm text-muted-foreground">
            <p>
              <strong>Integration:</strong> Add this form to your contact page or create a dedicated commissions page.
            </p>
            <p>
              <strong>Notifications:</strong> You'll receive email notifications for new commission requests.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
