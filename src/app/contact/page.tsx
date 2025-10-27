import { CTA } from "@/components/CTA";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Contact Paralete | Get in Touch for Legal Recruitment & Training",
  description: "Contact Paralete for AI-certified paralegal recruitment, training programs, and career opportunities. Get in touch with our global team.",
};

export default function Contact() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section 
        className="relative py-20 lg:py-32" 
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.6)), url("/assets/images/photo-1560472354-b33ff0c44a43.avif")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Get in 
              <span className="text-electric-400"> Touch</span>
            </p>
            <p className="text-xl text-gray-100 mb-8 max-w-4xl mx-auto leading-relaxed">
              Ready to transform your legal team or advance your paralegal career? 
              Contact our global team for personalized assistance and expert guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <MotionSection className="py-20 bg-white" variant="fadeUp">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <ContactForm />

            {/* Contact Information */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-navy-900 mb-6">
                Contact Information
              </h2>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-electric-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-electric-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy-900 mb-1">
                      Email Us
                    </h3>
                    <p className="text-navy-700 mb-1">info@paralete.com</p>
                    <p className="text-navy-600 text-sm">We&apos;ll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-electric-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-electric-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy-900 mb-1">
                      Call Us
                    </h3>
                    <p className="text-navy-700 mb-1">+44 7782 264564</p>
                    <p className="text-navy-600 text-sm">Mon-Fri, 9AM-6PM GMT</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-electric-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-electric-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy-900 mb-1">
                      Our Offices
                    </h3>
                    <div className="text-navy-700 space-y-1">
                      <p>London, UK</p>
                      <p>New York, USA</p>
                      <p>Dubai, UAE</p>
                      <p>Hong Kong</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-electric-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-electric-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy-900 mb-1">
                      Business Hours
                    </h3>
                    <div className="text-navy-700 space-y-1">
                      <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p>Saturday: 10:00 AM - 4:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                    <p className="text-navy-600 text-sm mt-2">All times in local office timezone</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-navy-50 rounded-lg">
                <p className="font-serif text-xl font-semibold text-navy-900 mb-3">
                  Quick Links
                </p>
                <div className="space-y-2">
                  <CTA href="/employers" variant="outline" size="sm" className="mr-1">
                    For Employers
                  </CTA>
                  <CTA href="/paralegals" variant="outline" size="sm"  className="mr-1">
                    For Paralegals
                  </CTA>
                  <CTA href="/academy" variant="outline" size="sm">
                    Academy Programs
                  </CTA>
                </div>
              </div>

              <div className="mt-8 p-6 bg-electric-50 rounded-lg">
                <p className="font-serif text-lg font-semibold text-navy-900 mb-3">
                  Send Us a Message Directly
                </p>
                <p className="text-navy-700 text-sm mb-4">
                  Prefer to send a quick message? Use the form on the left or contact us directly.
                </p>
                <div className="space-y-2">
                  <CTA href="mailto:info@paralete.com" variant="primary" size="sm"  className="mr-1">
                    Email Us Now
                  </CTA>
                  <CTA href="tel:+447782264564" variant="outline" size="sm" className="mr-1">
                    Call +44 7782 264564
                  </CTA>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
