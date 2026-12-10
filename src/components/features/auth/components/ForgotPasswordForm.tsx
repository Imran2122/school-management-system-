"use client";

import Link from "next/link";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { FormInput } from "@/components/forms/FormInput";
import { authClient } from "@/lib/auth-client";
import { forgotPasswordSchema } from "@/validations/auth.validation";

export function ForgotPasswordForm() {
  const form = useForm({
    defaultValues: { email: "" },
    validators: { onSubmit: forgotPasswordSchema },
    onSubmit: async ({ value }) => {
      const toastId = toast.loading("Sending reset link...");
      try {
        const { error } = await authClient.requestPasswordReset({
          email: value.email,
          redirectTo: "/reset-password",
        });
        if (error) {
          toast.error(error.message ?? "Unable to send reset link", { id: toastId });
          return;
        }
        toast.success("If an account exists, a reset link has been sent", { id: toastId });
        form.reset();
      } catch {
        toast.error("Something went wrong. Please try again", { id: toastId });
      }
    },
  });
  const FormField = form.Field;

  return (
    <Card className="w-full max-w-md shadow-xl">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Forgot password</CardTitle>
        <CardDescription>Enter your email to receive a reset link</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="forgot-password-form" onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          form.handleSubmit();
        }}>
          <FieldGroup>
            <FormField name="email">
              {(field) => (
                <FormInput field={field} label="Email" type="email" placeholder="you@example.com" autoComplete="email" />
              )}
            </FormField>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <Button className="w-full" form="forgot-password-form" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send reset link"}
            </Button>
          )}
        </form.Subscribe>
        <Link href="/login" className="text-sm font-medium text-primary hover:underline">Back to sign in</Link>
      </CardFooter>
    </Card>
  );
}