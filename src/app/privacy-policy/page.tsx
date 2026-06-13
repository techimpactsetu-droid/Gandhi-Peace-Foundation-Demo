import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Gandhi Peace Foundation",
  description: "Privacy Policy for the Gandhi Peace Foundation website.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-8">
          Privacy Policy
        </h1>
        <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground space-y-6">
          <p>
            Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
          
          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Information We Collect</h2>
          <p>
            We collect information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services, when you participate in activities on the website, or otherwise when you contact us. This may include personal information such as your name, email address, phone number, and physical address.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">2. How We Use Your Information</h2>
          <p>
            We use personal information collected via our website for a variety of purposes described below. We process your personal information for these purposes in reliance on our legitimate interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>To facilitate account creation and logon process.</li>
            <li>To send administrative information to you.</li>
            <li>To fulfill and manage your donations or volunteer requests.</li>
            <li>To protect our Services.</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">3. Will Your Information Be Shared?</h2>
          <p>
            We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We do not sell your personal information to third parties.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">4. Cookies and Similar Technologies</h2>
          <p>
            We may use cookies and similar tracking technologies to access or store information. You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies.
          </p>

          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">5. Contact Us</h2>
          <p>
            If you have questions or comments about this notice, you may email us at privacy@gandhipeacefoundation.org or by post to:
            <br /><br />
            Gandhi Peace Foundation<br />
            221/223, Deen Dayal Upadhyay Marg<br />
            New Delhi – 110002<br />
            India
          </p>
        </div>
      </div>
    </div>
  );
}
