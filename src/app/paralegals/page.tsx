import { CTA } from "@/components/CTA";
import { Globe, Zap, Users, Award, BookOpen, Briefcase } from "lucide-react";
import { MotionSection, MotionItem } from "@/components/MotionSection";

export const metadata = {
  title: "Paralegal Careers | AI Training & Global Legal Jobs | Paralete.com",
  description: "Advance your career with Paralete.com. Access AI certification, career coaching, and global placements in London, Dubai, New York, and Hong Kong.",
};

export default function Paralegals() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section 
        className="relative py-20 lg:py-32" 
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.6)), url("https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Build Your International Legal Career with 
              <span className="text-electric-400"> Paralete</span>
            </p>
            <p className="text-xl text-gray-100 mb-8 max-w-4xl mx-auto leading-relaxed">
              Paralete.com helps ambitious paralegals become tomorrow&apos;s leaders. We provide training, 
              career coaching, and exclusive placements with international firms.
            </p>
            <CTA href="#contact" variant="primary" size="lg" showArrow>
              Submit Your CV Today
            </CTA>
          </div>
        </div>
      </section>

      {/* Why Join Paralete */}
      <MotionSection className="py-20 bg-white" staggerChildren={0.12}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Why Join Paralete
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
            <MotionItem className="h-full">
              <div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  AI & Technology Training
                </h3>
                <p className="text-navy-700 text-sm mt-auto">
                  Certification in Casetext, Harvey AI, and leading legal research platforms.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Global Opportunities
                </h3>
                <p className="text-navy-700 text-sm mt-auto">
                  Placements across London, Dubai, New York, Hong Kong, and more.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Career Coaching
                </h3>
                <p className="text-navy-700 text-sm mt-auto">
                  CV writing, interview prep, and mentorship from industry experts.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Accelerated Career Growth
                </h3>
                <p className="text-navy-700 text-sm mt-auto">
                  Achieve international success while developing resilience, balance, and creativity.
                </p>
              </div>
            </MotionItem>
          </div>
        </div>
      </MotionSection>

      {/* Candidate Journey */}
      <MotionSection className="py-20 bg-gradient-to-r from-electric-50 to-navy-50" staggerChildren={0.1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Your Journey to Global Success
            </h2>
            <p className="text-xl text-navy-700 max-w-3xl mx-auto">
              A step-by-step pathway to building your international legal career
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <MotionItem>
              <div className="text-center">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy-900 mb-2">
                  Submit CV Confidentially
                </h3>
                <p className="text-navy-700 text-sm">
                  Upload your CV and let us know your career aspirations.
                </p>
              </div>
            </MotionItem>

            <MotionItem>
              <div className="text-center">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy-900 mb-2">
                  Receive Career Coaching
                </h3>
                <p className="text-navy-700 text-sm">
                  Get personalized guidance on CV optimization and interview skills.
                </p>
              </div>
            </MotionItem>

            <MotionItem>
              <div className="text-center">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy-900 mb-2">
                  Access Exclusive Roles
                </h3>
                <p className="text-navy-700 text-sm">
                  Be matched with international opportunities not available elsewhere.
                </p>
              </div>
            </MotionItem>

            <MotionItem>
              <div className="text-center">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy-900 mb-2">
                  Gain AI Certification
                </h3>
                <p className="text-navy-700 text-sm">
                  Complete Paralete Academy training in cutting-edge legal AI tools.
                </p>
              </div>
            </MotionItem>

            <MotionItem>
              <div className="text-center">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy-900 mb-2">
                  Build Global Career
                </h3>
                <p className="text-navy-700 text-sm">
                  Launch your international legal career with ongoing support.
                </p>
              </div>
            </MotionItem>
          </div>
        </div>
      </MotionSection>

      {/* Testimonial */}
      <MotionSection className="py-20 bg-white" variant="fade">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="bg-navy-50 rounded-lg p-8">
              <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-electric-600" />
              </div>
              <blockquote className="text-xl text-navy-700 italic mb-4">
                &quot;Paralete helped me secure a role in Dubai within 6 weeks of certification. 
                The AI training was game-changing, and the career coaching prepared me perfectly 
                for international opportunities.&quot;
              </blockquote>
              <cite className="text-navy-600 font-medium">
                — Aisha M., Academy Graduate
              </cite>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* CTA Section */}
      <MotionSection id="contact" className="py-20 bg-navy-900 text-white" variant="fade">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Ready to Launch Your Global Legal Career?
          </p>
          <p className="text-xl text-navy-200 mb-8">
            Join thousands of paralegals who have transformed their careers with Paralete. 
            Submit your CV today and take the first step towards international success.
          </p>
          <CTA href="/contact" variant="primary" size="lg" showArrow>
            Submit Your CV Today
          </CTA>
        </div>
      </MotionSection>
    </div>
  );
}
