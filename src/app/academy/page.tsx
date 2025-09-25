import { CTA } from "@/components/CTA";
import { CheckCircle, Globe, Zap, Users, Award, Clock, Network, Briefcase } from "lucide-react";
import { MotionSection, MotionItem } from "@/components/MotionSection";

export const metadata = {
  title: "Paralete Academy | AI Legal Training & Global Certification",
  description: "Join Paralete Academy for AI training, certification, and global placements. Learn from AI legal tech experts, gain leadership skills, and join a worldwide legal network.",
};

export default function Academy() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section 
        className="relative py-20 lg:py-32" 
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.6)), url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Paralete Academy — 
              <span className="text-electric-400"> AI Training, Certification & Global Careers</span>
            </p>
            <p className="text-xl text-gray-100 mb-8 max-w-4xl mx-auto leading-relaxed">
              The Paralete Academy is the only AI-focused training hub for paralegals worldwide. 
              Transform your career with cutting-edge AI legal tools and global placement opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTA href="#programs" variant="primary" size="lg" showArrow>
                Join the Academy & Gain Certification
              </CTA>
              <CTA href="#syllabus" variant="outline" size="lg" showArrow>
                Request a Syllabus
              </CTA>
            </div>
          </div>
        </div>
      </section>

      {/* Our Programs */}
      <MotionSection id="programs" className="py-20 bg-white" staggerChildren={0.12}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Our Programs
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* AI Certification Bootcamp */}
            <MotionItem>
              <div className="bg-gradient-to-br from-electric-50 to-navy-50 rounded-lg p-8 border border-electric-200">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-navy-900 mb-4">
                  AI Certification Bootcamp
                </h3>
                <p className="text-navy-700 mb-6">
                  4-day online course led by AI legal tech pioneers covering research tools, 
                  document automation, case analytics, and client-facing platforms.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-electric-600 mr-2" />
                    Casetext CoCounsel mastery
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-electric-600 mr-2" />
                    Harvey AI implementation
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-electric-600 mr-2" />
                    Document automation workflows
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-electric-600 mr-2" />
                    Case analytics and insights
                  </li>
                </ul>
                <div className="flex items-center text-navy-600 text-sm">
                  <Clock className="w-4 h-4 mr-2" />
                  4 days intensive training
                </div>
              </div>
            </MotionItem>

            {/* Global Work Placements */}
            <MotionItem>
              <div className="bg-gradient-to-br from-navy-50 to-electric-50 rounded-lg p-8 border border-navy-200">
                <div className="w-16 h-16 bg-navy-600 text-white rounded-full flex items-center justify-center mb-6">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-navy-900 mb-4">
                  Global Work Placements
                </h3>
                <p className="text-navy-700 mb-6">
                  Opportunities in London, New York, Dubai, Hong Kong, Sydney, and other major legal markets worldwide.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-navy-600 mr-2" />
                    International law firm placements
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-navy-600 mr-2" />
                    Corporate legal departments
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-navy-600 mr-2" />
                    Government legal positions
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-navy-600 mr-2" />
                    In-house counsel opportunities
                  </li>
                </ul>
                <div className="flex items-center text-navy-600 text-sm">
                  <Globe className="w-4 h-4 mr-2" />
                  50+ countries available
                </div>
              </div>
            </MotionItem>

            {/* Exchange Programmes */}
            <MotionItem>
              <div className="bg-gradient-to-br from-emerald-50 to-navy-50 rounded-lg p-8 border border-emerald-200">
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mb-6">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-navy-900 mb-4">
                  Exchange Programmes
                </h3>
                <p className="text-navy-700 mb-6">
                  Connect paralegals from South Africa, India, Australia, and New Zealand with global firms.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mr-2" />
                    Cross-cultural legal experience
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mr-2" />
                    International networking
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mr-2" />
                    Language skill development
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mr-2" />
                    Global perspective building
                  </li>
                </ul>
                <div className="flex items-center text-navy-600 text-sm">
                  <Users className="w-4 h-4 mr-2" />
                  Multi-country exchanges
                </div>
              </div>
            </MotionItem>

            {/* Leadership Certificate */}
            <MotionItem>
              <div className="bg-gradient-to-br from-navy-50 to-electric-50 rounded-lg p-8 border border-navy-200">
                <div className="w-16 h-16 bg-navy-600 text-white rounded-full flex items-center justify-center mb-6">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-navy-900 mb-4">
                  Leadership Certificate
                </h3>
                <p className="text-navy-700 mb-6">
                  Training in innovation, productivity, and client-facing skills for future legal leaders.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-navy-600 mr-2" />
                    Innovation management
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-navy-600 mr-2" />
                    Client relationship skills
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-navy-600 mr-2" />
                    Team leadership
                  </li>
                  <li className="flex items-center text-navy-700">
                    <CheckCircle className="w-5 h-5 text-navy-600 mr-2" />
                    Strategic thinking
                  </li>
                </ul>
                <div className="flex items-center text-navy-600 text-sm">
                  <Award className="w-4 h-4 mr-2" />
                  Executive-level training
                </div>
              </div>
            </MotionItem>
          </div>
        </div>
      </MotionSection>

      {/* Global Alumni Network */}
      <MotionSection className="py-20 bg-gradient-to-r from-electric-50 to-navy-50" staggerChildren={0.12}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Global Alumni Network
            </h2>
            <p className="text-xl text-navy-700 max-w-3xl mx-auto">
              Lifetime membership to a worldwide network of legal professionals and mentors
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <MotionItem>
              <div className="text-center p-6 rounded-lg bg-white shadow-sm">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Network className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Global Network
                </h3>
                <p className="text-navy-700 text-sm">
                  Connect with legal professionals across 50+ countries and build lasting relationships.
                </p>
              </div>
            </MotionItem>

            <MotionItem>
              <div className="text-center p-6 rounded-lg bg-white shadow-sm">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Mentorship Program
                </h3>
                <p className="text-navy-700 text-sm">
                  Access to senior legal professionals for career guidance and industry insights.
                </p>
              </div>
            </MotionItem>

            <MotionItem>
              <div className="text-center p-6 rounded-lg bg-white shadow-sm">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Career Opportunities
                </h3>
                <p className="text-navy-700 text-sm">
                  Exclusive access to job opportunities and career advancement programs.
                </p>
              </div>
            </MotionItem>
          </div>
        </div>
      </MotionSection>

      {/* Syllabus Request */}
      <MotionSection id="syllabus" className="py-20 bg-white" variant="fadeUp">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              Ready to Transform Your Legal Career?
            </h2>
            <p className="text-xl text-navy-700 mb-8">
              Join the Paralete Academy and gain the AI skills and global network needed to succeed 
              in the modern legal profession.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTA href="/contact" variant="primary" size="lg" showArrow>
                Join the Academy & Gain Certification
              </CTA>
              <CTA href="/contact" variant="outline" size="lg" showArrow>
                Request a Syllabus
              </CTA>
            </div>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
