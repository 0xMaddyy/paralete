import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Paralete.com",
  description: "Privacy Policy for Paralete International - How we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-serif text-4xl font-bold text-navy-900 mb-8">
          Privacy Policy
        </h1>
        
        <div className="prose prose-lg max-w-none text-navy-700">
          <p className="text-sm text-navy-500 mb-8">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              1. Introduction
            </h2>
            <p className="mb-4">
              Paralete International (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy and personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website, services, and applications.
            </p>
            <p className="mb-4">
              By using our services, you consent to the data practices described in this Privacy Policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              2. Information We Collect
            </h2>
            
            <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
              2.1 Personal Information
            </h3>
            <p className="mb-4">We may collect the following types of personal information:</p>
            <ul className="list-disc pl-6 mb-4">
              <li><strong>Contact Information:</strong> Name, email address, phone number, mailing address</li>
              <li><strong>Professional Information:</strong> Job title, company, work experience, education, certifications</li>
              <li><strong>Account Information:</strong> Username, password, profile preferences</li>
              <li><strong>Assessment Data:</strong> Test results, skills evaluations, performance metrics</li>
              <li><strong>Communication Records:</strong> Messages, feedback, support requests</li>
            </ul>

            <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
              2.2 Technical Information
            </h3>
            <p className="mb-4">We automatically collect certain technical information:</p>
            <ul className="list-disc pl-6 mb-4">
              <li><strong>Device Information:</strong> IP address, browser type, operating system</li>
              <li><strong>Usage Data:</strong> Pages visited, time spent, features used</li>
              <li><strong>Cookies and Tracking:</strong> Session data, preferences, analytics</li>
              <li><strong>Location Data:</strong> General geographic location (if permitted)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              3. How We Use Your Information
            </h2>
            <p className="mb-4">We use your information for the following purposes:</p>
            
            <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
              3.1 Service Provision
            </h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Facilitate recruitment and placement services</li>
              <li>Provide AI training and certification programs</li>
              <li>Match candidates with appropriate opportunities</li>
              <li>Deliver educational content and resources</li>
            </ul>

            <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
              3.2 Communication
            </h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Send service-related notifications and updates</li>
              <li>Respond to inquiries and provide customer support</li>
              <li>Share relevant job opportunities and training programs</li>
              <li>Send marketing communications (with your consent)</li>
            </ul>

            <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
              3.3 Improvement and Analytics
            </h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Analyze usage patterns and user behavior</li>
              <li>Improve our services and user experience</li>
              <li>Develop new features and training programs</li>
              <li>Conduct research and analytics</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              4. Information Sharing and Disclosure
            </h2>
            <p className="mb-4">We may share your information in the following circumstances:</p>
            
            <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
              4.1 With Your Consent
            </h3>
            <p className="mb-4">We share information when you explicitly consent, such as:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Sharing candidate profiles with potential employers</li>
              <li>Publishing success stories and testimonials</li>
              <li>Participating in networking events and forums</li>
            </ul>

            <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
              4.2 Service Providers
            </h3>
            <p className="mb-4">We may share information with trusted third-party service providers who assist us in:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Cloud hosting and data storage</li>
              <li>Email and communication services</li>
              <li>Analytics and performance monitoring</li>
              <li>Payment processing</li>
            </ul>

            <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
              4.3 Legal Requirements
            </h3>
            <p className="mb-4">We may disclose information when required by law or to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Comply with legal obligations</li>
              <li>Protect our rights and property</li>
              <li>Ensure user safety and security</li>
              <li>Respond to government requests</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              5. Data Security
            </h2>
            <p className="mb-4">We implement appropriate technical and organisational measures to protect your information:</p>
            <ul className="list-disc pl-6 mb-4">
              <li><strong>Encryption:</strong> Data is encrypted in transit and at rest</li>
              <li><strong>Access Controls:</strong> Limited access to authorized personnel only</li>
              <li><strong>Regular Audits:</strong> Security assessments and vulnerability testing</li>
              <li><strong>Staff Training:</strong> Privacy and security awareness programs</li>
              <li><strong>Incident Response:</strong> Procedures for handling security breaches</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              6. Data Retention
            </h2>
            <p className="mb-4">We retain your information for as long as necessary to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Provide our services and fulfill our obligations</li>
              <li>Comply with legal and regulatory requirements</li>
              <li>Resolve disputes and enforce agreements</li>
              <li>Maintain business records and analytics</li>
            </ul>
            <p className="mb-4">
              When information is no longer needed, we securely delete or anonymize it according to our data retention schedule.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              7. Your Rights and Choices
            </h2>
            <p className="mb-4">Depending on your location, you may have the following rights:</p>
            
            <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
              7.1 Access and Portability
            </h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Request access to your personal information</li>
              <li>Receive a copy of your data in a portable format</li>
              <li>Verify the accuracy of your information</li>
            </ul>

            <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
              7.2 Correction and Updates
            </h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Correct inaccurate or incomplete information</li>
              <li>Update your profile and preferences</li>
              <li>Modify your communication settings</li>
            </ul>

            <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
              7.3 Deletion and Restriction
            </h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Request deletion of your personal information</li>
              <li>Restrict processing of your data</li>
              <li>Object to certain uses of your information</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              8. Cookies and Tracking Technologies
            </h2>
            <p className="mb-4">We use cookies and similar technologies to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Remember your preferences and settings</li>
              <li>Analyze website traffic and usage patterns</li>
              <li>Provide personalized content and recommendations</li>
              <li>Improve website functionality and performance</li>
            </ul>
            <p className="mb-4">
              You can control cookie settings through your browser preferences. Note that disabling cookies may affect website functionality.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              9. International Data Transfers
            </h2>
            <p className="mb-4">
              As a global company, we may transfer your information to countries outside your residence. When we do so, we ensure appropriate safeguards are in place, including:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Standard contractual clauses approved by relevant authorities</li>
              <li>Adequacy decisions by data protection authorities</li>
              <li>Certification schemes and codes of conduct</li>
              <li>Other legally recognized transfer mechanisms</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              10. Children&apos;s Privacy
            </h2>
            <p className="mb-4">
              Our services are not intended for children under 16 years of age. We do not knowingly collect personal information from children under 16. If we become aware that we have collected personal information from a child under 16, we will take steps to delete such information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              11. Changes to This Privacy Policy
            </h2>
            <p className="mb-4">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Posting the updated policy on our website</li>
              <li>Sending email notifications to registered users</li>
              <li>Displaying prominent notices on our platform</li>
            </ul>
            <p className="mb-4">
              Your continued use of our services after changes become effective constitutes acceptance of the updated Privacy Policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              12. Contact Us
            </h2>
            <p className="mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-navy-50 p-4 rounded-lg">
              <p className="mb-2"><strong>Data Protection Officer</strong></p>
              <p className="mb-2">Email: privacy@paralete.com</p>
              <p className="mb-2">Address: London, UK | New York, USA | Dubai, UAE | Hong Kong</p>
              <p className="mb-2">Phone: +44 (0) 20 1234 5678</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-4">
              13. Regulatory Information
            </h2>
            <p className="mb-4">
              This Privacy Policy complies with applicable data protection laws, including:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>General Data Protection Regulation (GDPR) - European Union</li>
              <li>California Consumer Privacy Act (CCPA) - California, USA</li>
              <li>Personal Information Protection and Electronic Documents Act (PIPEDA) - Canada</li>
              <li>Privacy Act 1988 - Australia</li>
              <li>Other applicable local privacy laws</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
