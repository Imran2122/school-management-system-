"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
} from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { FormInput } from "@/components/forms/FormInput";
import { authClient } from "@/lib/auth-client";
import { loginSchema } from "@/validations/auth.validation";
import { SocialLogin } from "./SocialLogin";

export function LoginForm() {
  const router = useRouter();

  const form = useForm({
    defaultValues: { email: "", password: "" },
    validators: { onSubmit: loginSchema },
    onSubmit: async ({ value }) => {
      const toastId = toast.loading("Signing in...");
      try {
        const { error } = await authClient.signIn.email(value);

        if (error) {
          toast.error(error.message ?? "Invalid credentials", { id: toastId });
          return;
        }

        toast.success("Welcome back!", { id: toastId });
        router.push("/dashboard"); // redirects to the user's role dashboard
        router.refresh();
      } catch {
        toast.error("Something went wrong. Please try again", { id: toastId });
      }
    },
  });
  const FormField = form.Field;

  return (
    <Card className="w-full max-w-md rounded-2xl border-0 shadow-2xl ring-1 ring-border/70">
      <CardHeader className="space-y-2 px-6 pt-8 text-left sm:px-8">
        <CardTitle className="text-3xl font-bold tracking-tight">Welcome back</CardTitle>
        <CardDescription className="text-base">Sign in to your school account</CardDescription>
      </CardHeader>

      <CardContent className="px-6 sm:px-8">
        <form
          id="login-form"
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <FieldGroup className="space-y-4">
            <FormField
              name="email"
            >
              {(field) => (
                <FormInput field={field} label="Email" type="email" placeholder="you@example.com" />
              )}
            </FormField>
            <FormField
              name="password"
            >
              {(field) => (
                <FormInput field={field} label="Password" type="password" placeholder="••••••••" />
              )}
            </FormField>
            <div className="flex justify-end">
              <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">
                Forgot password?
              </Link>
            </div>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col gap-4 px-6 pb-8 sm:px-8">
        <form.Subscribe
          selector={(s) => s.isSubmitting}
        >
          {(isSubmitting) => (
            <Button className="h-11 w-full rounded-xl text-sm font-semibold shadow-sm" form="login-form" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Signing in..." : "Sign In"}
            </Button>
          )}
        </form.Subscribe>

        <SocialLogin />

        <p className="text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-primary hover:underline">
            Register
          </Link>
        </p>
        <div className="w-full border-t pt-4">
          <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Choose a portal
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-medium">
            <Link href="/student/login" className="text-muted-foreground transition-colors hover:text-primary">Student</Link>
            <Link href="/parent/login" className="text-muted-foreground transition-colors hover:text-primary">Parent</Link>
            <Link href="/admin/login" className="text-muted-foreground transition-colors hover:text-primary">Administrator</Link>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}