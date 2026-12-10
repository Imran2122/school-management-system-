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
import { registerSchema } from "@/validations/auth.validation";
import { SocialLogin } from "./SocialLogin";

export function RegisterForm() {
  const router = useRouter();

  const form = useForm({
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
    validators: { onSubmit: registerSchema },
    onSubmit: async ({ value }) => {
      const toastId = toast.loading("Creating your account...");
      try {
        const { error } = await authClient.signUp.email({
          name: value.name.trim(),
          email: value.email.trim(),
          password: value.password,
        });

        if (error) {
          toast.error(error.message ?? "Registration failed", { id: toastId });
          return;
        }

        toast.success("Account created successfully", { id: toastId });
        router.push("/dashboard");
        router.refresh();
      } catch {
        toast.error("Something went wrong. Please try again", { id: toastId });
      }
    },
  });
  const FormField = form.Field;

  return (
    <Card className="w-full max-w-md shadow-xl">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
        <CardDescription>Enter your information below to get started</CardDescription>
      </CardHeader>

      <CardContent>
        <form
          id="register-form"
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <FieldGroup className="space-y-4">
            <FormField
              name="name"
            >
              {(field) => (
                <FormInput
                  field={field}
                  label="Full Name"
                  placeholder="John Doe"
                  autoComplete="name"
                />
              )}
            </FormField>
            <FormField
              name="email"
            >
              {(field) => (
                <FormInput
                  field={field}
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              )}
            </FormField>
            <FormField
              name="password"
            >
              {(field) => (
                <FormInput
                  field={field}
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="new-password"
                />
              )}
            </FormField>
            <FormField
              name="confirmPassword"
            >
              {(field) => (
                <FormInput
                  field={field}
                  label="Confirm Password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="new-password"
                />
              )}
            </FormField>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col gap-3">
        <form.Subscribe
          selector={(s) => s.isSubmitting}
        >
          {(isSubmitting) => (
            <Button className="w-full" form="register-form" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating account..." : "Register"}
            </Button>
          )}
        </form.Subscribe>

        <SocialLogin />

        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}