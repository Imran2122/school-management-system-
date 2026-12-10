import Link from "next/link";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function VerifyEmailPage() {
  return (
    <Card className="w-full max-w-md shadow-xl text-center">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Verify your email</CardTitle>
        <CardDescription>
          Open the verification link sent to your email address. If you did not receive it, sign in and request another link.
        </CardDescription>
      </CardHeader>
      <CardFooter className="justify-center">
        <Link href="/login" className="text-sm font-medium text-primary hover:underline">
          Go to sign in
        </Link>
      </CardFooter>
    </Card>
  );
}