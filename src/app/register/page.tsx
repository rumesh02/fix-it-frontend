import type { Metadata } from "next";
import { RegisterWizard } from "@/components/auth/register-wizard";

export const metadata: Metadata = {
  title: "Create an account",
  description:
    "Join FixIT for free. Post jobs and get quotes, or sign up as a professional and find work near you.",
};

export default function RegisterPage() {
  return <RegisterWizard />;
}
