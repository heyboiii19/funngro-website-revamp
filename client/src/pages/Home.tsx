import { Link } from "wouter";
import { ArrowRight, Zap, Users, TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useSEOMeta } from "@/components/SEOMeta";

export default function Home() {
  useSEOMeta({
    title: "Funngro - Earn Real Money from Real Brands | 70+ Lakh Young Indians",
    description: "Join 70+ lakh young Indians earning real money from India's biggest brands. Free forever. Get paid in 24 hours via UPI. Backed by Shark Tank India.",
    keywords: "earn money, side hustle, freelance jobs, teen jobs, India, UPI payout, Shark Tank",
    ogTitle: "Funngro - Earn Real Money from Real Brands",
    ogDescription: "Join 70+ lakh young Indians earning real money. Get paid in 24 hours. Free forever.",
  });
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-blue-50 -z-10" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl -z-10" />

        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-slide-up">
            <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
              🚀 Backed by Shark Tank India Season 2
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-tight">
              Earn Real Money from Real Brands
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Join 70+ lakh young Indians earning real money. Get paid in 24 hours. Free forever.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/teen" className="px-8 py-4 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all duration-200 font-display font-bold text-lg flex items-center justify-center gap-2 group">
                For Teens <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/brands" className="px-8 py-4 border-2 border-emerald-500 text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors font-display font-bold text-lg">
                For Brands
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Why Funngro?
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            The platform connecting young India with real opportunities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-emerald-600" size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">
                Instant Payouts
              </h3>
              <p className="text-slate-600">
                Get paid in 24 hours via UPI or bank transfer. No delays, no hidden fees.
              </p>
            </div>

            <div className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-emerald-600" size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">
                Real Brands
              </h3>
              <p className="text-slate-600">
                Work with 5,000+ verified Indian brands. From fintech to fashion, real opportunities.
              </p>
            </div>

            <div className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="text-emerald-600" size={24} />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">
                Grow Your Income
              </h3>
              <p className="text-slate-600">
                Start with ₹1K/month, scale to ₹15K+/month as you grow. Progressive income ladder.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two Paths */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4 text-center">
            Choose Your Path
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Whether you're a teen looking to earn or a brand seeking authentic reach, Funngro has you covered.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Teen Path */}
            <Link href="/teen" className="group p-8 md:p-12 bg-gradient-to-br from-emerald-50 to-white rounded-2xl border border-emerald-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="text-5xl mb-6">👨‍💼</div>
              <h3 className="text-3xl font-display font-bold text-slate-900 mb-4">
                For Teens
              </h3>
              <p className="text-slate-600 mb-6">
                Earn your first real income. Work with brands you love. Get paid in 24 hours.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-slate-700">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                  Start earning in minutes
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                  No experience needed
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                  1,000+ live projects
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                  Instant UPI payouts
                </li>
              </ul>
              <div className="inline-flex items-center gap-2 text-emerald-600 font-display font-bold group-hover:gap-3 transition-all">
                Explore <ArrowRight size={20} />
              </div>
            </Link>

            {/* Brand Path */}
            <Link href="/brands" className="group p-8 md:p-12 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700 hover:border-emerald-400 hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="text-5xl mb-6">🏢</div>
              <h3 className="text-3xl font-display font-bold text-white mb-4">
                For Brands
              </h3>
              <p className="text-gray-300 mb-6">
                Reach authentic youth. Launch campaigns in days. Get real results with proven ROI.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-200">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                  70+ lakh engaged creators
                </li>
                <li className="flex items-center gap-3 text-gray-200">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                  8.5x average ROI
                </li>
                <li className="flex items-center gap-3 text-gray-200">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                  Real-time analytics
                </li>
                <li className="flex items-center gap-3 text-gray-200">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                  Performance-based pricing
                </li>
              </ul>
              <div className="inline-flex items-center gap-2 text-emerald-400 font-display font-bold group-hover:gap-3 transition-all">
                Explore <ArrowRight size={20} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-emerald-500 to-emerald-600">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            <div>
              <div className="text-4xl md:text-5xl font-display font-bold mb-2">
                70L+
              </div>
              <p className="text-emerald-100">Young Indians</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-display font-bold mb-2">
                5,000+
              </div>
              <p className="text-emerald-100">Brands</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-display font-bold mb-2">
                ₹17.5L+
              </div>
              <p className="text-emerald-100">Paid This Week</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-display font-bold mb-2">
                4.2★
              </div>
              <p className="text-emerald-100">Play Store Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-12">
            Trusted by Young India
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-emerald-600 mb-2">
                🦈 Shark Tank
              </div>
              <p className="text-sm text-slate-600">Season 2 Featured</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-emerald-600 mb-2">
                ✅ Verified
              </div>
              <p className="text-sm text-slate-600">All Creators</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-emerald-600 mb-2">
                🔒 Secure
              </div>
              <p className="text-sm text-slate-600">Data Protected</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-emerald-600 mb-2">
                ⚡ Instant
              </div>
              <p className="text-sm text-slate-600">24h Payouts</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Join thousands of teens earning real money and brands reaching authentic audiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-display font-bold text-lg"
            >
              Download App
            </a>
            <Link href="/brands" className="px-8 py-4 border-2 border-emerald-500 text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors font-display font-bold text-lg">
              For Brands
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
