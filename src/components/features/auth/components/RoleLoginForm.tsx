"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { FormInput } from "@/components/forms/FormInput";
import { authClient } from "@/lib/auth-client";
import { ROLE_HOME, type Role } from "@/lib/constants/roles";
import { loginSchema } from "@/validations/auth.validation";

const roleLabels: Record<Role, string> = {
  admin: "Administrator",
  parent: "Parent",
  student: "Student",
  teacher: "Teacher",
};

export function RoleLoginForm({ role }: { role: Role }) {
  const router = useRouter();
  const label = roleLabels[role];
  const form = useForm({
    defaultValues: { email: "", password: "" },
    validators: { onSubmit: loginSchema },
    onSubmit: async ({ value }) => {
      const toastId = toast.loading(`Signing in to the ${label.toLowerCase()} portal...`);
      try {
        const { data, error } = await authClient.signIn.email(value);

        if (error) {
          toast.error(error.message ?? "Invalid credentials", { id: toastId });
          return;
        }

        if (data?.user.role !== role) {
          await authClient.signOut();
          toast.error(`This account does not have ${label.toLowerCase()} access`, { id: toastId });
          return;
        }

        toast.success(`Welcome to the ${label.toLowerCase()} portal`, { id: toastId });
        router.push(ROLE_HOME[role]);
        router.refresh();
      } catch {
        toast.error("Unable to sign in. Please try again", { id: toastId });
      }
    },
  });
  const FormField = form.Field;

  return (
    <Card className="w-full max-w-md rounded-2xl border-0 shadow-2xl ring-1 ring-border/70">
      <CardHeader className="space-y-2 px-6 pt-8 text-left sm:px-8">
        <CardTitle className="text-3xl font-bold tracking-tight">{label} sign in</CardTitle>
        <CardDescription className="text-base">Sign in with your {label.toLowerCase()} account</CardDescription>
      </CardHeader>
      <CardContent className="px-6 sm:px-8">
        <form
          id={`${role}-login-form`}
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            form.handleSubmit();
          }}
        >
          <FieldGroup className="space-y-4">
            <FormField name="email">
              {(field) => (
                <FormInput
                  field={field}
                  label={`${label} email`}
                  type="email"
                  placeholder="you@school.edu"
                  autoComplete="username"
                />
              )}
            </FormField>
            <FormField name="password">
              {(field) => (
                <FormInput
                  field={field}
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
              )}
            </FormField>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-4 px-6 pb-8 sm:px-8">
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <Button className="h-11 w-full rounded-xl text-sm font-semibold shadow-sm" form={`${role}-login-form`} type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Signing in..." : `Sign in as ${label.toLowerCase()}`}
            </Button>
          )}
        </form.Subscribe>
        <Link href="/forgot-password" className="text-sm font-medium text-primary hover:underline">
          Forgot password?
        </Link>
        <Link href="/login" className="text-sm text-muted-foreground hover:underline">
          Back to standard sign in
        </Link>
      </CardFooter>
    </Card>
  );
}
