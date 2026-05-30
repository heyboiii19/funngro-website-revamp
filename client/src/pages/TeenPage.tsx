import { ChevronDown, Download } from "lucide-react";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useSEOMeta } from "@/components/SEOMeta";


export default function TeenPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  useSEOMeta({
    title: "Funngro - Earn Real Money for Teens | 70+ Lakh Young Indians",
    description: "Join 70+ lakh young Indians earning real money from brands. Get paid in 24 hours via UPI. Free forever. No experience needed. Start earning today!",
    keywords: "earn money, teen jobs, side hustle, freelance, India, UPI payout",
    ogTitle: "Funngro - Your First Real Income",
    ogDescription: "Earn real money from brands you already love. Get paid in 24 hours. Free forever.",
  });

  const workCategories = [
    {
      icon: "🎬",
      title: "Content Creation",
      description: "Create reels, posts, and blogs for real brand campaigns",
      earnings: "₹500 - ₹5,000",
    },
    {
      icon: "📢",
      title: "Brand Promotion",
      description: "Share and promote brands you already follow",
      earnings: "₹200 - ₹2,000",
    },
    {
      icon: "👥",
      title: "Referrals",
      description: "Bring friends and earn when they sign up",
      earnings: "₹100 - ₹1,000",
    },
    {
      icon: "✅",
      title: "Micro Tasks",
      description: "Surveys, sampling, and product testing",
      earnings: "₹50 - ₹500",
    },
  ];

  const testimonials = [
    {
      name: "Sarthak",
      age: 16,
      location: "Delhi",
      earnings: "₹3,90,000+",
      quote: "100 rejection emails. Never quit. Now I work with the founders on Funngro's product.",
      image: "👨‍💼",
    },
    {
      name: "Anshika",
      age: 20,
      location: "Mumbai",
      earnings: "₹2,25,000+",
      quote: "Thought earning apps were fake. First instant withdrawal changed everything.",
      image: "👩‍💼",
    },
    {
      name: "Priya",
      age: 18,
      location: "Bangalore",
      earnings: "₹1,50,000+",
      quote: "Started as pocket money, now it's my main income source.",
      image: "👩‍🎓",
    },
  ];

  const faqs = [
    {
      question: "How old do I need to be to join Funngro?",
      answer: "You need to be at least 14 years old to start earning on Funngro. You'll need parental consent if you're under 18.",
    },
    {
      question: "When will I get my first payout?",
      answer: "You can get your first payout within 24 hours of completing your first task. Payouts are instant via UPI or bank transfer.",
    },
    {
      question: "Is Funngro really free?",
      answer: "Yes! Funngro is completely free to join and use. There are no hidden charges or subscription fees.",
    },
    {
      question: "How much can I earn?",
      answer: "Earnings vary based on the tasks you complete. On average, active users earn ₹4,100/month. Top 5% earn ₹18,000+/month.",
    },
    {
      question: "Is my data safe on Funngro?",
      answer: "Yes, we take data security seriously. All your information is encrypted and protected. We never sell your data to third parties.",
    },
    {
      question: "Can I withdraw to my bank account?",
      answer: "Yes! You can withdraw to UPI or your bank account. Withdrawals are processed instantly, 24/7.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-white -z-10" />
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 animate-slide-up">
            <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
              ✨ 70+ lakh young Indians already earning
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 leading-tight">
              Your First Real Income
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Earn real money from brands you already love. No experience needed. Get paid in UPI within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all duration-200 font-medium flex items-center justify-center gap-2 group"
              >
                <Download size={20} />
                Download App
              </a>
              <a
                href="#how-it-works"
                className="px-8 py-3 border-2 border-emerald-500 text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors font-medium text-center"
              >
                See How It Works
              </a>
            </div>
          </div>
          <div className="relative h-96 md:h-full">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663067152540/g6Jj2ExomXdQFCJksUScXr/funngro-teen-hero-fLFt8v7YbectKYsGJJesBA.webp"
              alt="Teens earning on Funngro"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-slate-50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-emerald-600 mb-2">
                70L+
              </div>
              <p className="text-slate-600 text-sm">Young Indians Earning</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-emerald-600 mb-2">
                5,000+
              </div>
              <p className="text-slate-600 text-sm">Real Brands</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-emerald-600 mb-2">
                24h
              </div>
              <p className="text-slate-600 text-sm">Payout Time</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-emerald-600 mb-2">
                4.2★
              </div>
              <p className="text-slate-600 text-sm">Play Store Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Get Started in 3 Steps
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            First payout in under 24 hours. Simple, transparent, and completely free.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Download & Sign Up",
                description: "Get the Funngro app. OTP verification takes just 2 minutes. You're in.",
                icon: "📱",
              },
              {
                step: "02",
                title: "Pick a Campaign",
                description: "Choose from 1,000+ live projects. Pick what suits your interests.",
                icon: "🎯",
              },
              {
                step: "03",
                title: "Get Paid",
                description: "Complete tasks and receive instant payouts to UPI or bank.",
                icon: "💰",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 hover:border-emerald-300 transition-all duration-300 group"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center font-display font-bold text-lg">
                  {item.step}
                </div>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Categories */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Four Kinds of Work
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            All from real brands. Pick what you're good at.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {workCategories.map((category, idx) => (
              <div
                key={idx}
                className="p-6 bg-white rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-slate-600 mb-4">{category.description}</p>
                <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                  {category.earnings}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Real Stories. Real Earnings.
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            See how teens like you are climbing the income ladder.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="p-8 bg-gradient-to-br from-emerald-50 to-white rounded-2xl border border-emerald-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-4xl">{testimonial.image}</div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-slate-600">
                      {testimonial.age} • {testimonial.location}
                    </p>
                  </div>
                </div>
                <p className="text-slate-700 mb-4 italic">"{testimonial.quote}"</p>
                <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold">
                  {testimonial.earnings}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Income Ladder */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Your Path to Success
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Progressive earning stages as you grow your skills and influence.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                stage: "Start",
                title: "Your First Income",
                description: "Brand surveys, sampling, simple promotion tasks. Earn your first real income.",
                earnings: "₹1K–₹3K/mo",
                icon: "🚀",
              },
              {
                stage: "Grow",
                title: "Multiply & Influence",
                description: "Refer friends, build your network, create content. Your earnings multiply.",
                earnings: "₹3K–₹7K/mo",
                icon: "📈",
              },
              {
                stage: "Build",
                title: "Your Own Business",
                description: "Run brand promotions at scale, lead teams, manage campaigns.",
                earnings: "₹7K–₹15K+/mo",
                icon: "🏢",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-emerald-300 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold mb-4">
                  {item.stage}
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 mb-4">{item.description}</p>
                <div className="text-lg font-display font-bold text-emerald-600">
                  {item.earnings}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-slate-600 mb-12">
            Got questions? We've got answers.
          </p>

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
            Ready to Start Earning?
          </h2>
          <p className="text-xl text-emerald-50 mb-8 max-w-2xl mx-auto">
            Join 70+ lakh young Indians earning real money from real brands. First payout in 24 hours.
          </p>
          <a
            href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-white text-emerald-600 rounded-lg hover:bg-gray-100 transition-colors font-display font-bold text-lg"
          >
            Download Funngro Now
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
