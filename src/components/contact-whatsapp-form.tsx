import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { z } from "zod";

const services = [
  "Gypsum Decoration",
  "False Ceiling & LED",
  "Painting Works",
  "Drywall Partition",
  "Full Interior Work",
];

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,30}$/, "Please enter a valid phone number"),
  service: z.string().trim().min(2, "Please choose a service").max(80, "Service is too long"),
  message: z.string().trim().min(10, "Please add project details").max(700, "Message is too long"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const initialFormValues: ContactFormValues = {
  name: "",
  phone: "",
  service: "Gypsum Decoration",
  message: "",
};

export function ContactWhatsappForm({ className = "" }: { className?: string }) {
  const [formValues, setFormValues] = useState<ContactFormValues>(initialFormValues);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setFormValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submitToWhatsapp = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = contactFormSchema.safeParse(formValues);

    if (!result.success) {
      setErrors(
        Object.fromEntries(
          result.error.issues.map((issue) => [issue.path[0], issue.message]),
        ) as Partial<Record<keyof ContactFormValues, string>>,
      );
      return;
    }

    const message = [
      "Hello Alihoson Decor, I need a quote.",
      `Name: ${result.data.name}`,
      `Phone: ${result.data.phone}`,
      `Service: ${result.data.service}`,
      `Details: ${result.data.message}`,
    ].join("\n");

    window.open(
      `https://wa.me/971551543909?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <form
      onSubmit={submitToWhatsapp}
      className={`rounded-3xl border border-border bg-card p-8 shadow-card md:p-12 ${className}`}
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Quick message</p>
        <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">
          Send your project details to WhatsApp
        </h2>
        <span className="mt-5 inline-block gold-divider" />
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-medium">
          Name
          <input
            value={formValues.name}
            onChange={(event) => updateField("name", event.target.value)}
            maxLength={80}
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-smooth focus:border-gold"
            placeholder="Your name"
          />
          {errors.name && (
            <span className="mt-1 block text-xs text-destructive">{errors.name}</span>
          )}
        </label>
        <label className="block text-sm font-medium">
          Phone
          <input
            value={formValues.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            maxLength={30}
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-smooth focus:border-gold"
            placeholder="+971 55 ..."
          />
          {errors.phone && (
            <span className="mt-1 block text-xs text-destructive">{errors.phone}</span>
          )}
        </label>
        <fieldset className="md:col-span-2">
          <legend className="text-sm font-medium">Service needed</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((service) => (
              <button
                key={service}
                type="button"
                onClick={() => updateField("service", service)}
                className={`rounded-xl border px-4 py-3 text-left text-sm transition-smooth ${
                  formValues.service === service
                    ? "border-gold bg-gold-soft/30 text-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-gold/60"
                }`}
              >
                {service}
              </button>
            ))}
          </div>
          {errors.service && (
            <span className="mt-1 block text-xs text-destructive">{errors.service}</span>
          )}
        </fieldset>
        <label className="block text-sm font-medium md:col-span-2">
          Project details
          <textarea
            value={formValues.message}
            onChange={(event) => updateField("message", event.target.value)}
            maxLength={700}
            rows={5}
            className="mt-2 w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-smooth focus:border-gold"
            placeholder="Tell us about your room, villa, office, ceiling size or work needed"
          />
          {errors.message && (
            <span className="mt-1 block text-xs text-destructive">{errors.message}</span>
          )}
        </label>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-charcoal shadow-gold transition-smooth hover:scale-[1.01] md:w-auto"
      >
        <MessageCircle className="h-4 w-4" /> Submit to WhatsApp
      </button>
    </form>
  );
}
