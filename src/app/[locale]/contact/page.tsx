import type { Metadata } from "next";
import Link from "@/i18n/navigation";
import {
  ArrowRight,
  BriefcaseBusiness,
  Clock,
  Mail,
  MessageCircle,
  MessagesSquare,
  Phone,
  Route,
  type LucideIcon,
} from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { publicMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return publicMetadata(ROUTES.contact, {
    title: m.contact.metaTitle,
    description: m.contact.metaDescription,
  });
}

/** Where each help link goes; the texts are in contact.help, in the same order. */
const HELP_LINKS: { href: string; icon: LucideIcon }[] = [
  { href: ROUTES.howItWorks, icon: Route },
  { href: ROUTES.myJobs, icon: MessagesSquare },
  { href: ROUTES.becomeProvider, icon: BriefcaseBusiness },
];

export default async function ContactPage() {
  const { m, L } = await getI18n();
  const { email, phone, hours } = siteConfig.contact;
  const details = [
    email && {
      icon: Mail,
      label: L((m) => m.contact.email, undefined, "start"),
      value: email,
      href: `mailto:${email}`,
    },
    phone && {
      icon: Phone,
      label: L((m) => m.contact.phone, undefined, "start"),
      value: phone,
      href: `tel:${phone.replace(/\s/g, "")}`,
    },
    hours && { icon: Clock, label: L((m) => m.contact.hours, undefined, "start"), value: hours },
  ].filter((detail) => !!detail);

  return (
    <section
      aria-labelledby="contact-heading"
      className="relative isolate overflow-hidden bg-stone-50 pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Decorative warm glow */}
      <div
        aria-hidden
        className="animate-float-slow absolute -top-40 -left-32 -z-10 size-[32rem] rounded-full bg-brand-200/40 blur-3xl"
      />

      <Container className="grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
        {/* Source order is intro, form, help links so the form comes
            second on small screens; on desktop the links sit under the intro. */}
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
          <Reveal>
            <Eyebrow icon={<MessageCircle aria-hidden />}>
              {L((m) => m.contact.eyebrow, undefined, "start")}
            </Eyebrow>
            <h1
              id="contact-heading"
              data-fit="contact.title"
              className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-balance text-stone-900 sm:text-5xl lg:text-6xl"
            >
              {m.contact.title}{" "}
              <span className="block text-brand-600">{m.contact.titleAccent}</span>
            </h1>
            <p
              data-fit="contact.text"
              className="mt-5 max-w-lg text-lg leading-relaxed text-stone-600"
            >
              {m.contact.text}
            </p>
          </Reveal>

          {details.length > 0 && (
            <Reveal delay={100}>
              <dl className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <div
                    key={value}
                    className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-stone-200"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <dt className="text-sm text-stone-500">{label}</dt>
                      <dd className="font-semibold text-stone-900">
                        {href ? (
                          <a
                            href={href}
                            className="rounded-sm hover:text-brand-700 hover:underline"
                          >
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </div>

        {/* Form */}
        <Reveal
          delay={100}
          className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1"
        >
          <div className="rounded-3xl bg-white p-6 shadow-2xl ring-1 shadow-stone-900/10 ring-stone-200 sm:p-10">
            <ContactForm />
          </div>
        </Reveal>

        {/* Other ways to get help */}
        <Reveal
          delay={150}
          className="lg:col-span-5 lg:col-start-1 lg:row-start-2"
        >
          <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
            {L((m) => m.contact.helpTitle, undefined, "start")}
          </h2>
          <ul className="mt-4 space-y-3">
            {HELP_LINKS.map(({ href, icon: Icon }, index) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-stone-200 transition duration-300 hover:shadow-lg hover:shadow-stone-900/5 hover:ring-brand-200"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span data-fit="contact.help.title" className="block font-semibold text-stone-900">
                      {m.contact.help[index].title}
                    </span>
                    <span data-fit="contact.help.text" className="mt-0.5 block text-sm text-stone-600">
                      {m.contact.help[index].description}
                    </span>
                  </span>
                  <ArrowRight
                    className="size-5 shrink-0 text-stone-400 transition group-hover:translate-x-1 group-hover:text-brand-600"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
