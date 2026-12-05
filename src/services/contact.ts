import { env } from "@/config/env";

export const CONTACT_TOPICS = [
  "General question",
  "Help with a job",
  "Joining as a professional",
  "Report a problem",
  "Partnerships",
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export type ContactMessage = {
  name: string;
  email: string;
  phone?: string;
  topic: ContactTopic;
  message: string;
};

// TODO: confirm this endpoint with the backend.
const CONTACT_ENDPOINT = `${env.apiUrl}/api/contact`;

/** Sends a contact form message to the FixIT API. Throws if it fails. */
export async function sendContactMessage(input: ContactMessage) {
  const response = await fetch(CONTACT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error(`Contact request failed with status ${response.status}`);
  }
}
