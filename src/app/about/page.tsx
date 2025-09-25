import { CTA } from "@/components/CTA";
import { Globe, Users, Award, Briefcase, Heart, Target, Lightbulb } from "lucide-react";
import { MotionSection, MotionItem } from "@/components/MotionSection";

export const metadata = {
  title: "About Paralete.com | Global Paralegal Recruitment & Training Leader",
  description: "Founded by UK lawyer Gurvir Birang, Paralete.com recruits AI-certified paralegals worldwide and trains ambitious candidates through Paralete Academy.",
};

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section 
        className="relative py-20 lg:py-32" 
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.6)), url("https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              About 
              <span className="text-electric-400"> Paralete.com</span>
            </p>
            <p className="text-xl text-gray-100 mb-8 max-w-4xl mx-auto leading-relaxed">
              Paralete.com was created to transform how paralegals are recruited, trained, and deployed internationally. 
              We believe in the power of AI-enhanced legal talent to drive innovation and efficiency in the legal profession.
            </p>
          </div>
        </div>
      </section>

      {/* Our Beliefs */}
      <MotionSection className="py-20 bg-white" staggerChildren={0.12}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Our Beliefs
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            <MotionItem className="h-full">
              <div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Strategic Assets
                </h3>
                <p className="text-navy-700 text-sm mt-auto">
                  Paralegals are strategic assets, not just assistants. They drive innovation and efficiency in modern law firms.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  AI Transformation
                </h3>
                <p className="text-navy-700 text-sm mt-auto">
                  AI is reshaping the profession — early adopters will thrive. We prepare our candidates for this future.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
                <div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-electric-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  World-Class Training
                </h3>
                <p className="text-navy-700 text-sm mt-auto">
                  Ambitious paralegals deserve world-class training and global opportunities to reach their potential.
                </p>
              </div>
            </MotionItem>
          </div>
        </div>
      </MotionSection>

      {/* Our Mission */}
      <MotionSection className="py-20 bg-gradient-to-r from-electric-50 to-navy-50" variant="fadeUp" staggerChildren={0.1}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Our Mission
            </h2>
            <p className="text-xl text-navy-700 max-w-3xl mx-auto">
              To lead international paralegal recruitment by providing AI-certified talent and world-class training
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            <MotionItem className="h-full">
              <div className="h-full text-center">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Supply AI-Certified Talent
                </h3>
                <p className="text-navy-700 text-sm">
                  Providing firms with rigorously vetted, AI-trained, multilingual paralegals ready to drive efficiency.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Train Future Leaders
                </h3>
                <p className="text-navy-700 text-sm">
                  Training ambitious students via Paralete Academy in partnership with global AI experts.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                  Build Global Community
                </h3>
                <p className="text-navy-700 text-sm">
                  Creating a worldwide community of future legal leaders connected through technology and innovation.
                </p>
              </div>
            </MotionItem>
          </div>
        </div>
      </MotionSection>

      {/* Founder Section */}
      <MotionSection className="py-20 bg-white" variant="fadeUp">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                Meet Our Founder
              </h2>
              <div className="space-y-4 text-navy-700">
                <p>
                  Founded by UK lawyer <strong>Gurvir Birang</strong> with 25+ years&apos; legal experience, 
                  Paralete.com understands first-hand how AI and globalization are reshaping legal services.
                </p>
                <p>
                  Gurvir&apos;s vision combines deep legal expertise with cutting-edge technology, creating 
                  a recruitment platform that prepares paralegals for the future of law.
                </p>
                <p>
                  Having worked across multiple jurisdictions and witnessed the evolution of legal 
                  technology, Gurvir founded Paralete to bridge the gap between traditional legal 
                  recruitment and the AI-powered future.
                </p>
              </div>
              <div className="mt-8">
                <CTA href="/contact" variant="outline" size="md" showArrow>
                  Connect on LinkedIn
                </CTA>
              </div>
            </div>
            
            <div className="text-center">
              <div className="w-64 h-64 bg-gradient-to-br from-electric-100 to-navy-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <div className="w-48 h-48 bg-gradient-to-br from-electric-200 to-navy-200 rounded-full flex items-center justify-center">
                  <Users className="w-24 h-24 text-navy-600" />
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy-900 mb-2">
                Gurvir Birang
              </h3>
              <p className="text-navy-600 font-medium mb-1">Founder & CEO</p>
              <p className="text-navy-500 text-sm">25+ Years Legal Experience</p>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* Values Section */}
      <MotionSection className="py-20 bg-navy-900 text-white" variant="fade">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Our Values
            </p>
            <p className="text-xl text-navy-200 max-w-3xl mx-auto">
              The principles that guide everything we do at Paralete
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            <MotionItem className="h-full">
              <div className="h-full text-center">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">
                  Excellence
                </h3>
                <p className="text-navy-200 text-sm">
                  We maintain the highest standards in everything we do, from candidate vetting to training delivery.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">
                  Integrity
                </h3>
                <p className="text-navy-200 text-sm">
                  We operate with complete transparency and honesty in all our relationships and processes.
                </p>
              </div>
            </MotionItem>

            <MotionItem className="h-full">
              <div className="h-full text-center">
                <div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">
                  Innovation
                </h3>
                <p className="text-navy-200 text-sm">
                  We embrace cutting-edge technology and forward-thinking approaches to legal recruitment.
                </p>
              </div>
            </MotionItem>
          </div>
        </div>
      </MotionSection>

      {/* CTA Section */}
      <MotionSection className="py-20 bg-white" variant="fadeUp">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
            Ready to Join the Future of Legal Recruitment?
          </h2>
          <p className="text-xl text-navy-700 mb-8">
            Whether you&apos;re a firm looking for AI-certified talent or a paralegal ready to advance your career, 
            Paralete is here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTA href="/employers" variant="primary" size="lg" showArrow>
              Submit a Vacancy
            </CTA>
            <CTA href="/paralegals" variant="outline" size="lg" showArrow>
              Submit Your CV
            </CTA>
            <CTA href="/academy" variant="secondary" size="lg" showArrow>
              Join Paralete Academy
            </CTA>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
