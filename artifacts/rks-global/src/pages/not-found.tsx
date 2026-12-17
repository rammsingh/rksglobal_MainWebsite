import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-[75vh] w-full flex items-center justify-center px-4 pt-28 pb-16">
        <Card className="w-full max-w-md border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex mb-4 gap-3 items-center">
              <AlertCircle className="h-7 w-7 text-destructive shrink-0" />
              <h1 className="text-2xl font-bold text-foreground">404 Page Not Found</h1>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              This page could not be found. Check the address or return to our website.
            </p>
            <Link href="/about" className="inline-flex mt-5 min-h-11 items-center font-semibold text-primary underline underline-offset-4">
              Return to About
            </Link>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
