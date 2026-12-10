"use client";

import { useState } from "react";
import { toast } from "sonner";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold">Contact us</h1>
          <p className="mt-4 text-muted-foreground">Send a message to the school office.</p>
          <div className="mt-8 space-y-3 text-sm">
            <p><strong>Email:</strong> office@school.edu</p>
            <p><strong>Phone:</strong> +880 1700 000000</p>
            <p><strong>Address:</strong> 123 School Road, Dhaka</p>
          </div>
        </div>
        <form
          className="grid gap-4 rounded-xl border bg-card p-6"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
            toast.success("Message sent. The school office will contact you.");
          }}
        >
          <label className="grid gap-2 text-sm font-medium">Name<input name="name" required className="h-9 rounded-lg border border-input px-3" /></label>
          <label className="grid gap-2 text-sm font-medium">Email<input name="email" type="email" required className="h-9 rounded-lg border border-input px-3" /></label>
          <label className="grid gap-2 text-sm font-medium">Message<textarea name="message" required rows={5} className="rounded-lg border border-input px-3 py-2" /></label>
          <button type="submit" className="h-9 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground">
            {sent ? "Send another message" : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}