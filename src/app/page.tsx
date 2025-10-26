import { CTA } from "@/components/CTA";
import { CheckCircle, Globe, Shield, Zap, Award } from "lucide-react";
import { MotionSection, MotionItem } from "@/components/MotionSection";

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section 
        className="relative py-20 lg:py-32" 
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.5)), url("/assets/images/eyq6yfzv1ejhxnx5nrth.avif")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Cutting Edge Paralegal Recruitment — 
              <span className="text-electric-400"> Certified, Vetted, Global</span>
            </p>
            <p className="text-xl text-gray-100 mb-8 max-w-4xl mx-auto leading-relaxed">
              At Paralete.com, we connect ambitious, multilingual paralegals with leading international firms. 
              Our candidates are certified in the latest AI legal tools and vetted through a five-stage assessment. 
              For students and graduates, Paralete Academy provides AI training, certification, and career pathways to global opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTA href="/employers" variant="primary" size="lg" showArrow>
                Hire AI-Certified Paralegals
              </CTA>
              <CTA href="/paralegals" variant="outline" size="lg" showArrow>
                Submit Your CV
              </CTA>
              <CTA href="/academy" variant="secondary" size="lg" showArrow>
                Join Paralete Academy
              </CTA>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Paralete */}
      <MotionSection className="py-20 bg-white" staggerChildren={0.12}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Why Firms & Candidates Choose Paralete
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
            <MotionItem className="h-full">
              <div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Rigorous Vetting
                </h3>
                <p className="text-navy-700 text-sm mt-auto">
                  Rigorous filtering of applications to select only the most qualified candidates through legal aptitude, AI skills, and case review assessments.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  AI Certification
                </h3>
                <p className="text-navy-700 text-sm mt-auto">
                  Training includes Casetext CoCounsel, Harvey AI, and industry-standard case management tools.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Global Talent
                </h3>
                <p className="text-navy-700 text-sm mt-auto">
                  Candidates sourced from South Africa, India, Australia, and New Zealand for placements worldwide.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Proven Value
                </h3>
                <p className="text-navy-700 text-sm mt-auto">
                  Reduce operational costs and boost billing efficiency with flexible recruitment models.
                </p>
              </div>
            </MotionItem>
          </div>
        </div>
      </MotionSection>

      {/* Trust Block */}
      <MotionSection className="py-16 bg-navy-900 text-white" variant="fade">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-serif text-2xl md:text-3xl font-bold mb-8 text-electric-400">
              Trusted by International Law Firms
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 text-navy-200">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-electric-400" />
                <span>As featured in Legal Week</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-electric-400" />
                <span>As featured in Law.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-electric-400" />
                <span>As featured in Financial Times</span>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* Stats Section */}
      <MotionSection className="py-20 bg-gradient-to-r from-electric-50 to-navy-50" variant="fadeUp">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <MotionItem>
              <div>
                <div className="text-4xl font-bold text-electric-600 mb-2">Rigorous</div>
                <div className="text-navy-700 font-medium">Filtering Process</div>
                <div className="text-navy-600 text-sm">Quality candidate selection</div>
              </div>
            </MotionItem>
            <MotionItem>
              <div>
                <div className="text-4xl font-bold text-electric-600 mb-2">50+</div>
                <div className="text-navy-700 font-medium">Countries</div>
                <div className="text-navy-600 text-sm">Global placements</div>
              </div>
            </MotionItem>
            <MotionItem>
              <div>
                <div className="text-4xl font-bold text-electric-600 mb-2">100%</div>
                <div className="text-navy-700 font-medium">AI Certified</div>
                <div className="text-navy-600 text-sm">All candidates trained</div>
              </div>
            </MotionItem>
          </div>
        </div>
      </MotionSection>

      {/* CTA Section */}
      <MotionSection className="py-20 bg-white" variant="fadeUp">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
            Ready to Transform Your Legal Team?
          </h2>
          <p className="text-xl text-navy-700 mb-8">
            Join the future of legal recruitment with AI-certified paralegals and cutting-edge training programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTA href="/employers" variant="primary" size="lg" showArrow>
              Start Hiring Today
            </CTA>
            <CTA href="/academy" variant="outline" size="lg" showArrow>
              Explore Academy
            </CTA>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}