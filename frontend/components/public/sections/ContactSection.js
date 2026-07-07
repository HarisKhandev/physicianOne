'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/Textarea';
import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function ContactSection({ contact }) {
  const form = contact.form ?? {
    title: 'Send a Message',
    description: 'We will respond within one business day.',
    submitLabel: 'Send Message',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'phone', label: 'Phone', type: 'tel', required: false },
      { name: 'message', label: 'Message', type: 'textarea', required: true },
    ],
  };
  const hoursDisplay =
    typeof contact.hours === 'string'
      ? contact.hours
      : [contact.hours?.weekdays, contact.hours?.saturday, contact.hours?.sunday]
          .filter(Boolean)
          .join(' · ');

  return (
    <>
      <SectionWrapper
        id="contact"
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle={form.description}
        glow
        wide
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <div className="space-y-5">
              {[
                { icon: MapPin, title: 'Address', content: contact.address },
                {
                  icon: Phone,
                  title: 'Phone',
                  content: contact.phone,
                  href: `tel:${contact.phone.replace(/\s/g, '')}`,
                },
                {
                  icon: Mail,
                  title: 'Email',
                  content: contact.email,
                  href: `mailto:${contact.email}`,
                },
                { icon: Clock, title: 'Hours', content: hoursDisplay },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-border/50 bg-muted/30 p-5 backdrop-blur-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{item.title}</h3>
                    {item.href ? (
                      <a href={item.href} className="mt-1 block text-muted-foreground hover:text-primary">
                        {item.content}
                      </a>
                    ) : (
                      <p className="mt-1 text-muted-foreground">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <form
              className="glass-card rounded-2xl p-6 shadow-glass sm:p-8"
              onSubmit={(e) => e.preventDefault()}
              noValidate
            >
              <h3 className="font-display text-xl font-normal tracking-tight">{form.title}</h3>
              <div className="mt-6 space-y-4">
                {form.fields.map((field) => (
                  <div key={field.name}>
                    <Label htmlFor={field.name}>
                      {field.label}
                      {field.required && <span className="text-destructive"> *</span>}
                    </Label>
                    {field.type === 'textarea' ? (
                      <Textarea
                        id={field.name}
                        name={field.name}
                        required={field.required}
                        className="mt-1.5"
                        rows={4}
                      />
                    ) : (
                      <Input
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        required={field.required}
                        className="mt-1.5"
                      />
                    )}
                  </div>
                ))}
              </div>
              <Button type="submit" className="mt-6 w-full rounded-xl" size="lg">
                {form.submitLabel}
              </Button>
            </form>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      <section
        aria-label="Book appointment"
        className="relative overflow-hidden gradient-hero py-16 sm:py-20"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.1),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-eyebrow text-primary-foreground/70">Ready to visit?</p>
          <h2 className="mt-4 font-display text-3xl font-normal tracking-tight text-primary-foreground sm:text-4xl">
            Book your appointment today.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/80">
            Whether it&apos;s a routine check-up or complex internal medicine — compassionate,
            evidence-based care is one click away.
          </p>
          <Link
            href="/patient/appointments/book"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary-foreground px-8 text-base font-semibold text-primary shadow-luxury transition-transform hover:scale-[1.02] sm:h-13"
          >
            Book Appointment
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
