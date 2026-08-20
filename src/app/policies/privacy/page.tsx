import type { Metadata } from "next";
import { PolicyTemplate } from "@/components/policy/PolicyTemplate";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Velvet Chair Salon collects and uses information submitted through this website.",
  alternates: { canonical: "/policies/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/policies/privacy" }])} />
      <PolicyTemplate title="Privacy Policy" updated="August 2026" path="/policies/privacy">
        <p>
          This is a placeholder privacy policy for the Velvet Chair Salon website, to be reviewed and
          finalised with the salon&rsquo;s legal counsel before launch.
        </p>
        <h2 className="font-display text-lg text-charcoal-900 mt-8">Information we collect</h2>
        <p>
          When you request an appointment, contact us by phone or WhatsApp, or submit a form on this
          site, we collect the details you provide — typically your name, phone number and the service
          you&rsquo;re interested in — solely to respond to your request and manage your appointment.
        </p>
        <h2 className="font-display text-lg text-charcoal-900 mt-8">How we use it</h2>
        <p>
          Information is used to confirm and manage appointments, respond to enquiries, and — only with
          your explicit consent — send appointment-related WhatsApp messages. We do not sell client
          information to third parties.
        </p>
        <h2 className="font-display text-lg text-charcoal-900 mt-8">Analytics</h2>
        <p>
          This site uses consent-aware analytics to understand how pages are used and improve the
          experience. Analytics cookies are only set with your consent, where required by law.
        </p>
        <h2 className="font-display text-lg text-charcoal-900 mt-8">Contact</h2>
        <p>
          For questions about this policy or your information, contact us at {site.phoneDisplay} (number
          to be verified before launch).
        </p>
      </PolicyTemplate>
    </>
  );
}
