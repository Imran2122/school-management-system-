"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { FormInput } from "@/components/forms/FormInput";
import { authClient } from "@/lib/auth-client";
import { resetPasswordSchema } from "@/validations/auth.validation";

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const form = useForm({
    defaultValues: { password: "", confirmPassword: "" },
    validators: { onSubmit: resetPasswordSchema },
    onSubmit: async ({ value }) => {
      if (!token) {
        toast.error("This reset link is invalid or has expired");
        return;
      }
      const toastId = toast.loading("Updating password...");
      try {
        const { error } = await authClient.resetPassword({
          newPassword: value.password,
          token,
        });
        if (error) {
          toast.error(error.message ?? "Unable to reset password", { id: toastId });
          return;
        }
        toast.success("Password updated successfully", { id: toastId });
        router.push("/login");
        router.refresh();
      } catch {
        toast.error("Something went wrong. Please try again", { id: toastId });
      }
    },
  });
  const FormField = form.Field;

  if (!token) {
    return (
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Invalid reset link</CardTitle>
          <CardDescription>This link is invalid or has expired.</CardDescription>
        </CardHeader>
        <CardFooter className="justify-center">
          <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">Request a new link</Link>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md shadow-xl">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Reset password</CardTitle>
        <CardDescription>Choose a new password for your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="reset-password-form" onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          form.handleSubmit();
        }}>
          <FieldGroup className="space-y-4">
            <FormField name="password">
              {(field) => (
                <FormInput field={field} label="New Password" type="password" placeholder="••••••••" autoComplete="new-password" />
              )}
            </FormField>
            <FormField name="confirmPassword">
              {(field) => (
                <FormInput field={field} label="Confirm Password" type="password" placeholder="••••••••" autoComplete="new-password" />
              )}
            </FormField>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <Button className="w-full" form="reset-password-form" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Updating..." : "Reset password"}
            </Button>
          )}
        </form.Subscribe>
        <Link href="/login" className="text-sm font-medium text-primary hover:underline">Back to sign in</Link>
      </CardFooter>
    </Card>
  );
}