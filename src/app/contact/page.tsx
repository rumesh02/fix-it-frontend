import type { Metadata } from "next";
import Link from "next/link";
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

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Questions about a job, joining as a professional or anything else? Send the FixIT team a message.",
};

type HelpLink = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

const HELP_LINKS: HelpLink[] = [
  {
    title: "New to FixIT?",
    description: "See how posting a job and choosing a professional works.",
    href: ROUTES.howItWorks,
    icon: Route,
  },
  {
    title: "Already working with a professional?",
    description: "Messages and updates for your job are in My jobs.",
    href: ROUTES.myJobs,
    icon: MessagesSquare,
  },
  {
    title: "Want to join as a professional?",
    description: "Find out how to create your profile and start quoting.",
    href: ROUTES.becomeProvider,
    icon: BriefcaseBusiness,
  },
];

export default function ContactPage() {
  const { email, phone, hours } = siteConfig.contact;
  const details = [
    email && {
      icon: Mail,
      label: "Email",
      value: email,
      href: `mailto:${email}`,
    },
    phone && {
      icon: Phone,
      label: "Phone",
      value: phone,
      href: `tel:${phone.replace(/\s/g, "")}`,
    },
    hours && { icon: Clock, label: "Hours", value: hours },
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
              We&apos;re here to help
            </Eyebrow>
            <h1
              id="contact-heading"
              className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-balance text-stone-900 sm:text-5xl lg:text-6xl"
            >
              Let&apos;s talk.{" "}
              <span className="block text-brand-600">
                We&apos;re listening.
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-600">
              A question about a job, joining as a professional or something
              else entirely? Send us a message and our team will get back to
              you.
            </p>
          </Reveal>

          {details.length > 0 && (
            <Reveal delay={100}>
              <dl className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <div
                    key={label}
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
            You might find your answer here
          </h2>
          <ul className="mt-4 space-y-3">
            {HELP_LINKS.map(({ title, description, href, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-stone-200 transition duration-300 hover:shadow-lg hover:shadow-stone-900/5 hover:ring-brand-200"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-stone-900">
                      {title}
                    </span>
                    <span className="mt-0.5 block text-sm text-stone-600">
                      {description}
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
