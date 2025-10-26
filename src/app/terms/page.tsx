import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Paralete.com",
  description: "Terms of Service for Paralete International - Legal recruitment and AI training services.",
};

export default function TermsPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-serif text-4xl font-bold text-navy-900 mb-8">
          Terms of Service
        </h1>
        
        <div className="prose prose-lg max-w-none text-navy-700">
          <p className="text-sm text-navy-500 mb-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="mb-4">
              By accessing and using Paralete.com (&quot;the Service&quot;), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              2. Description of Service
            </h2>
            <p className="mb-4">
              Paralete International provides recruitment services connecting qualified paralegals with international law firms, as well as AI legal training and certification programs through Paralete Academy. Our services include:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Paralegal recruitment and placement services</li>
              <li>AI legal tool training and certification</li>
              <li>Career development and professional networking</li>
              <li>Educational resources and training programs</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              3. User Accounts and Registration
            </h2>
            <p className="mb-4">
              To access certain features of our service, you may be required to create an account. You agree to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain and update your account information</li>
              <li>Maintain the security of your password and account</li>
              <li>Accept responsibility for all activities under your account</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              4. Candidate Vetting and Certification
            </h2>
            <p className="mb-4">
              All paralegal candidates undergo a rigorous five-stage assessment process including:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Legal aptitude testing</li>
              <li>AI skills assessment</li>
              <li>Case review and analysis</li>
              <li>Language proficiency evaluation</li>
              <li>Professional reference verification</li>
            </ul>
            <p className="mb-4">
              Only candidates who successfully complete all assessment stages are eligible for placement through our platform.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              5. Employer Services
            </h2>
            <p className="mb-4">
              Employers using our recruitment services agree to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Provide accurate job descriptions and requirements</li>
              <li>Conduct interviews and assessments in good faith</li>
              <li>Comply with applicable employment laws and regulations</li>
              <li>Maintain confidentiality of candidate information</li>
              <li>Pay agreed-upon placement fees as specified in separate agreements</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              6. Academy Training Programs
            </h2>
            <p className="mb-4">
              Paralete Academy training programs include:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Casetext CoCounsel certification</li>
              <li>Harvey AI training and assessment</li>
              <li>Industry-standard case management tools</li>
              <li>Legal research and writing skills</li>
              <li>International legal practice preparation</li>
            </ul>
            <p className="mb-4">
              Completion of training programs does not guarantee employment placement. Certification is valid for 24 months and may require renewal.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              7. Payment Terms
            </h2>
            <p className="mb-4">
              Payment terms for our services are outlined in separate service agreements. Generally:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Placement fees are due upon successful candidate placement</li>
              <li>Training program fees are due before program commencement</li>
              <li>All fees are non-refundable unless otherwise specified</li>
              <li>Late payment may result in service suspension</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              8. Intellectual Property
            </h2>
            <p className="mb-4">
              All content, materials, and intellectual property on our platform, including but not limited to training materials, assessments, and proprietary methodologies, remain the exclusive property of Paralete International. Users may not reproduce, distribute, or create derivative works without written permission.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              9. Privacy and Data Protection
            </h2>
            <p className="mb-4">
              We are committed to protecting your privacy and personal data. Our collection, use, and protection of personal information is governed by our Privacy Policy, which is incorporated into these Terms by reference.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              10. Limitation of Liability
            </h2>
            <p className="mb-4">
              To the maximum extent permitted by law, Paralete International shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities, arising from your use of our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              11. Termination
            </h2>
            <p className="mb-4">
              We may terminate or suspend your account and access to our services at any time, with or without cause, with or without notice, for any reason whatsoever, including without limitation if you breach the Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              12. Governing Law
            </h2>
            <p className="mb-4">
              These Terms shall be governed by and construed in accordance with the laws of England and Wales, without regard to its conflict of law provisions. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              13. Changes to Terms
            </h2>
            <p className="mb-4">
              We reserve the right to modify these Terms at any time. We will notify users of any material changes by posting the new Terms on this page and updating the &quot;Last updated&quot; date. Your continued use of the Service after any such changes constitutes your acceptance of the new Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              14. Contact Information
            </h2>
            <p className="mb-4">
              If you have any questions about these Terms of Service, please contact us at:
            </p>
            <div className="bg-navy-50 p-4 rounded-lg">
              <p className="mb-2"><strong>Paralete International</strong></p>
              <p className="mb-2">Email: legal@paralete.com</p>
              <p className="mb-2">Address: London, UK | New York, USA | Dubai, UAE | Hong Kong</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
