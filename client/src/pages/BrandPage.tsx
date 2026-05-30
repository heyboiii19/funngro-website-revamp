import { ChevronDown, TrendingUp, Users, Zap } from "lucide-react";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useSEOMeta } from "@/components/SEOMeta";


export default function BrandPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  useSEOMeta({
    title: "Funngro for Brands - Reach 70+ Lakh Young Indians | Performance Marketing",
    description: "Connect with 70+ lakh engaged young Indians. Launch campaigns in days. Get real results with 8.5x average ROI. Performance-based pricing.",
    keywords: "youth marketing, influencer marketing, Gen Z, brand campaigns, performance marketing, India",
    ogTitle: "Funngro for Brands - Reach Authentic Youth",
    ogDescription: "Reach 70+ lakh young Indians with authentic campaigns. Real results. Real ROI.",
  });

  const benefits = [
    {
      icon: "🎯",
      title: "Authentic Reach",
      description: "Connect with 70+ lakh engaged young Indians who actively participate in brand campaigns.",
    },
    {
      icon: "📊",
      title: "Real-Time Analytics",
      description: "Track campaign performance with detailed metrics on engagement, reach, and ROI.",
    },
    {
      icon: "💰",
      title: "Cost Effective",
      description: "Pay only for results. Performance-based pricing ensures maximum ROI on your marketing spend.",
    },
    {
      icon: "⚡",
      title: "Fast Execution",
      description: "Launch campaigns in days, not weeks. Get real results from real users immediately.",
    },
    {
      icon: "🔍",
      title: "Detailed Insights",
      description: "Understand your audience with demographic data, engagement patterns, and feedback.",
    },
    {
      icon: "🛡️",
      title: "Brand Safety",
      description: "All creators are verified. We ensure authentic, safe, and compliant campaign execution.",
    },
  ];

  const campaignTypes = [
    {
      title: "Content Creation",
      description: "Get authentic content from creators for your brand",
      examples: "Reels, TikToks, Instagram posts, YouTube videos",
    },
    {
      title: "Brand Promotion",
      description: "Leverage creator networks for organic brand awareness",
      examples: "Social media posts, stories, testimonials",
    },
    {
      title: "Sampling & Testing",
      description: "Get real feedback from your target audience",
      examples: "Product testing, surveys, reviews",
    },
    {
      title: "Influencer Campaigns",
      description: "Partner with micro and macro influencers",
      examples: "Sponsored posts, product launches, collaborations",
    },
  ];

  const caseStudies = [
    {
      brand: "FinTech Leader",
      category: "Financial Services",
      challenge: "Reach young adults for app adoption",
      result: "45% increase in app downloads, 2.3M impressions",
      roi: "8.5x ROI",
    },
    {
      brand: "D2C Fashion",
      category: "E-commerce",
      challenge: "Build brand awareness among Gen Z",
      result: "₹2.5L revenue from campaign, 15K engaged users",
      roi: "12x ROI",
    },
    {
      brand: "EdTech Platform",
      category: "Education",
      challenge: "Increase course enrollments",
      result: "1,200 new enrollments, 89% completion rate",
      roi: "6.2x ROI",
    },
  ];

  const faqs = [
    {
      question: "How does Funngro work for brands?",
      answer: "You create a campaign with your objectives and budget. Our platform matches you with relevant creators. They complete tasks and submit deliverables. You get real-time analytics and results.",
    },
    {
      question: "What's the minimum budget to get started?",
      answer: "We work with brands of all sizes. Campaigns can start from ₹10,000. We'll help you design a campaign that fits your budget and goals.",
    },
    {
      question: "How do you ensure content quality?",
      answer: "All creators are verified and rated. You can review portfolios before selecting creators. We have quality checks and approval workflows to ensure brand-safe content.",
    },
    {
      question: "How long does a campaign take?",
      answer: "Most campaigns launch within 3-5 days of approval. Execution timelines vary based on campaign complexity, typically 2-4 weeks.",
    },
    {
      question: "What kind of reporting do you provide?",
      answer: "Real-time dashboards with engagement metrics, reach, impressions, conversions, and ROI. Custom reports available on request.",
    },
    {
      question: "Can we target specific demographics?",
      answer: "Yes! You can target by age, location, interests, and engagement level. Our platform helps you reach exactly who you want to reach.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 -z-10" />
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 animate-slide-up">
            <div className="inline-block bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-full text-sm font-medium">
              ✨ Trusted by 5,000+ Indian brands
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
              Reach Authentic Youth. Real Results.
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Connect with 70+ lakh engaged young Indians. Launch campaigns in days. Get real results with performance-based pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:brands@funngro.com?subject=Schedule Demo"
                className="px-8 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all duration-200 font-medium text-center"
              >
                Schedule Demo
              </a>
              <a
                href="#case-studies"
                className="px-8 py-3 border-2 border-emerald-500 text-emerald-400 rounded-lg hover:bg-emerald-500/10 transition-colors font-medium text-center"
              >
                View Case Studies
              </a>
            </div>
          </div>
          <div className="relative h-96 md:h-full">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663067152540/g6Jj2ExomXdQFCJksUScXr/funngro-brand-hero-TtTt6XVLrLoNtgMKiLCU7T.webp"
              alt="Brand analytics dashboard"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-emerald-50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-emerald-600 mb-2">
                5,000+
              </div>
              <p className="text-slate-600 text-sm">Brands Partnered</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-emerald-600 mb-2">
                70L+
              </div>
              <p className="text-slate-600 text-sm">Active Creators</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-emerald-600 mb-2">
                8.5x
              </div>
              <p className="text-slate-600 text-sm">Average ROI</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-emerald-600 mb-2">
                2.5B+
              </div>
              <p className="text-slate-600 text-sm">Annual Impressions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Funngro */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Why Choose Funngro?
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Everything you need to reach, engage, and convert authentic young audiences.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Types */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Campaign Types
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Choose the campaign type that fits your marketing goals.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {campaignTypes.map((campaign, idx) => (
              <div
                key={idx}
                className="p-8 bg-white rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">
                  {campaign.title}
                </h3>
                <p className="text-slate-600 mb-4">{campaign.description}</p>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-slate-500">
                    <span className="font-medium">Examples:</span> {campaign.examples}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            How It Works
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Simple, transparent, and results-driven.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Create Campaign",
                description: "Define your goals, budget, and target audience",
              },
              {
                step: "02",
                title: "Select Creators",
                description: "Browse and select from verified creators",
              },
              {
                step: "03",
                title: "Monitor Results",
                description: "Track performance in real-time",
              },
              {
                step: "04",
                title: "Get Insights",
                description: "Detailed analytics and ROI reports",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative p-6 bg-gradient-to-br from-emerald-50 to-white rounded-xl border border-emerald-200"
              >
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center font-display font-bold text-sm">
                  {item.step}
                </div>
                <h3 className="text-lg font-display font-bold text-slate-900 mb-2 mt-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="py-16 md:py-24 bg-slate-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Success Stories
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            See how leading brands achieved their goals with Funngro.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, idx) => (
              <div
                key={idx}
                className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-6">
                  <h3 className="text-2xl font-display font-bold text-slate-900 mb-1">
                    {study.brand}
                  </h3>
                  <p className="text-sm text-emerald-600 font-medium">{study.category}</p>
                </div>
                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                  <div>
                    <p className="text-sm text-slate-600 font-medium">Challenge</p>
                    <p className="text-slate-700">{study.challenge}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 font-medium">Result</p>
                    <p className="text-slate-700">{study.result}</p>
                  </div>
                </div>
                <div className="text-3xl font-display font-bold text-emerald-600">
                  {study.roi}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Simple, Performance-Based Pricing
          </h2>
          <p className="text-center text-slate-600 mb-12">
            Pay only for results. No hidden fees.
          </p>

          <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl border border-emerald-200 p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-display font-bold text-emerald-600 mb-2">
                  ₹10K
                </div>
                <p className="text-slate-600">Minimum Budget</p>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-emerald-600 mb-2">
                  0%
                </div>
                <p className="text-slate-600">Platform Fee</p>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-emerald-600 mb-2">
                  8.5x
                </div>
                <p className="text-slate-600">Average ROI</p>
              </div>
            </div>
            <p className="text-center text-slate-600 mt-8">
              Custom pricing available for enterprise campaigns. Contact our sales team for details.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-gray-200 rounded-lg overflow-hidden hover:border-emerald-300 transition-colors"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full p-6 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-display font-bold text-slate-900 text-left">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    size={20}
                    className={`text-emerald-600 flex-shrink-0 transition-transform duration-300 ${
                      expandedFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedFaq === idx && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-slate-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-emerald-500 to-emerald-600">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Ready to Reach Authentic Youth?
          </h2>
          <p className="text-xl text-emerald-50 mb-8 max-w-2xl mx-auto">
            Join 5,000+ brands using Funngro to reach, engage, and convert 70+ lakh young Indians.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:brands@funngro.com?subject=Schedule Demo"
              className="px-8 py-4 bg-white text-emerald-600 rounded-lg hover:bg-gray-100 transition-colors font-display font-bold text-lg text-center"
            >
              Schedule Demo
            </a>
            <a
              href="mailto:brands@funngro.com?subject=Contact Sales"
              className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors font-display font-bold text-lg text-center"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
