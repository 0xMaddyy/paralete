import { CTA } from "@/components/CTA";
import { CheckCircle, Users, Globe, DollarSign } from "lucide-react";
import { MotionSection, MotionItem } from "@/components/MotionSection";

export const metadata = {
	title: "Hire AI-Certified Paralegals | Global Legal Recruitment | Paralete.com",
	description: "Access rigorously vetted, AI-trained, multilingual paralegals to boost productivity and lower costs. Paralete.com delivers certified talent from global pools to leading firms.",
};

export default function Employers() {
	return (
		<div className="bg-white">
		{/* Hero Section */}
		<section 
			className="relative py-20 lg:py-32" 
			style={{
				backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.6)), url("https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80")',
				backgroundSize: 'cover',
				backgroundPosition: 'center',
				backgroundAttachment: 'fixed'
			}}
		>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center">
					<p className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
						Hire AI-Certified Paralegals — 
						<span className="text-electric-400"> Trained, Tested, Global</span>
					</p>
					<p className="text-xl text-gray-100 mb-8 max-w-4xl mx-auto leading-relaxed">
							The legal profession is shifting. Clients demand efficiency, law firms face rising costs, and AI is transforming workflows. 
							Paralete.com provides a smarter model of recruitment.
						</p>
						<CTA href="#contact" variant="primary" size="lg" showArrow>
							Submit a Vacancy Today
						</CTA>
					</div>
				</div>
		</section>

			{/* What We Offer */}
			<MotionSection className="py-20 bg-white" staggerChildren={0.12}>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
							What We Offer
						</h2>
					</div>
					
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
						<MotionItem className="h-full">
							<div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
								<div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
									<CheckCircle className="w-8 h-8 text-electric-600" />
								</div>
								<h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
									Certified Talent
								</h3>
								<p className="text-navy-700 text-sm mt-auto">
									Paralegals trained in AI tools, document review, legal research, and case management.
								</p>
							</div>
						</MotionItem>

						<MotionItem className="h-full">
							<div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
								<div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
									<Users className="w-8 h-8 text-electric-600" />
								</div>
								<h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
									Rigorous Vetting
								</h3>
								<p className="text-navy-700 text-sm mt-auto">
									Multi-stage assessments ensure only top-tier paralegals are shortlisted.
								</p>
							</div>
						</MotionItem>

						<MotionItem className="h-full">
							<div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
								<div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
									<Globe className="w-8 h-8 text-electric-600" />
								</div>
								<h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
									Global Coverage
								</h3>
								<p className="text-navy-700 text-sm mt-auto">
									Access multilingual talent across time zones.
								</p>
							</div>
						</MotionItem>

						<MotionItem className="h-full">
							<div className="h-full text-center p-6 rounded-lg bg-navy-50 hover:bg-navy-100 transition-colors flex flex-col">
								<div className="w-16 h-16 bg-electric-100 rounded-full flex items-center justify-center mx-auto mb-4">
									<DollarSign className="w-8 h-8 text-electric-600" />
								</div>
								<h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
									Cost-Efficient Recruitment
								</h3>
								<p className="text-navy-700 text-sm mt-auto">
									Reduce overheads without compromising quality.
								</p>
							</div>
						</MotionItem>
					</div>
				</div>
			</MotionSection>

			{/* Our Process */}
			<MotionSection className="py-20 bg-gradient-to-r from-electric-50 to-navy-50" variant="fadeUp" staggerChildren={0.1}>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
							Our Process
						</h2>
						<p className="text-xl text-navy-700 max-w-3xl mx-auto">
							A streamlined approach to finding the perfect AI-certified paralegal for your firm
						</p>
					</div>
					
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
						<MotionItem>
							<div className="text-center">
								<div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
									1
								</div>
								<h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
									Submit a Vacancy Brief
								</h3>
								<p className="text-navy-700 text-sm">
									Tell us about your requirements, culture, and specific needs.
								</p>
							</div>
						</MotionItem>

						<MotionItem>
							<div className="text-center">
								<div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
									2
								</div>
								<h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
									Receive Curated Shortlist
								</h3>
								<p className="text-navy-700 text-sm">
									We present 3-5 pre-vetted candidates matching your criteria.
								</p>
							</div>
						</MotionItem>

						<MotionItem>
							<div className="text-center">
								<div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
									3
								</div>
								<h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
									Interview Selected Candidates
								</h3>
								<p className="text-navy-700 text-sm">
									Conduct interviews with our support and guidance.
								</p>
							</div>
						</MotionItem>

						<MotionItem>
							<div className="text-center">
								<div className="w-16 h-16 bg-electric-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
									4
								</div>
								<h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
									Onboard Seamlessly
								</h3>
								<p className="text-navy-700 text-sm">
									We handle all paperwork and ensure smooth integration.
								</p>
							</div>
						</MotionItem>
					</div>
				</div>
			</MotionSection>

			{/* FAQ Section */}
			<MotionSection className="py-20 bg-white" variant="fadeUp" staggerChildren={0.08}>
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center mb-16">
						<h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
							Frequently Asked Questions
						</h2>
					</div>
					
					<div className="space-y-8">
						<MotionItem>
							<div className="bg-navy-50 rounded-lg p-6">
								<h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
									How do AI-certified paralegals increase productivity?
								</h3>
								<p className="text-navy-700">
									Our paralegals are trained in cutting-edge AI tools like Casetext CoCounsel and Harvey AI, 
									enabling them to handle document review, legal research, and case management with unprecedented 
									speed and accuracy. This typically results in 40-60% faster completion of routine tasks.
								</p>
							</div>
						</MotionItem>

						<MotionItem>
							<div className="bg-navy-50 rounded-lg p-6">
								<h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
									Which regions do you recruit from?
								</h3>
								<p className="text-navy-700">
									We source talent from South Africa, India, Australia, and New Zealand, with placements 
									available in London, New York, Dubai, Hong Kong, and other major legal markets worldwide. 
									Our global network ensures 24/7 coverage for international firms.
								</p>
							</div>
						</MotionItem>

						<MotionItem>
							<div className="bg-navy-50 rounded-lg p-6">
								<h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
									Can firms sponsor candidates through Paralete Academy?
								</h3>
								<p className="text-navy-700">
									Yes, we offer corporate sponsorship programs where firms can sponsor promising candidates 
									through our Academy training. This creates a pipeline of future-ready talent specifically 
									trained for your firm&apos;s needs and culture.
								</p>
							</div>
						</MotionItem>
					</div>
				</div>
			</MotionSection>

			{/* CTA Section */}
			<MotionSection id="contact" className="py-20 bg-navy-900 text-white" variant="fade">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<p className="font-serif text-3xl md:text-4xl font-bold mb-6">
						Ready to Hire AI-Certified Paralegals?
					</p>
					<p className="text-xl text-navy-200 mb-8">
						Submit your vacancy brief today and receive a curated shortlist of pre-vetted, 
						AI-certified paralegals within 48 hours.
					</p>
					<CTA href="/contact" variant="primary" size="lg" showArrow>
						Submit a Vacancy Today
					</CTA>
				</div>
			</MotionSection>
		</div>
	);
}
