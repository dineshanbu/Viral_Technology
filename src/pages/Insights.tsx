import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { YellowHighlight } from '../components/YellowHighlight';
import { Button } from '../components/Button';
import { ArticleModal } from '../components/ArticleModal';
import { ARTICLES } from '../constants/data';
import { Article } from '../types';
import { Search, Mail, ArrowRight, Lightbulb, TrendingUp, Users, Rocket, Clock, Calendar, User, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const Insights: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [emailSubcribed, setEmailSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const categories = ['All', 'Digital Marketing', 'Branding', 'Creative Design', 'Web & App', 'Industry Trends'];

  const featuredArticle = ARTICLES.find(a => a.featured) || ARTICLES[0];
  const regularArticles = ARTICLES.filter(a => !a.featured);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      setEmailSubscribed(true);
      setTimeout(() => setEmailSubscribed(false), 3000);
      setEmailInput('');
    }
  };

  const filteredRegularArticles = regularArticles.filter(art => {
    const matchesCat = selectedCategory === 'All' || art.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      <Breadcrumb currentPage="Insights" />

      {/* Hero Section */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <p className="font-script text-2xl md:text-3xl text-gray-300 font-bold">
                Ideas, Trends & Perspectives
              </p>

              <h1 className="text-4xl sm:text-6xl font-black text-white font-heading uppercase tracking-tight leading-[0.95]">
                Stay Ahead. <br />
                <YellowHighlight>Think Beyond.</YellowHighlight>
              </h1>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                Insights, ideas and inspiration from the minds behind Viralup — to help brands grow smarter, faster and stronger.
              </p>
            </div>

            {/* Right Lightbulb Bulb Graphic */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] rounded-full bg-[#161822] border-2 border-[#FFC700]/40 p-6 flex items-center justify-center shadow-2xl">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#FFC700]/20 border border-[#FFC700] text-[#FFC700] flex items-center justify-center mx-auto shadow-lg shadow-amber-500/20 animate-pulse">
                    <Lightbulb className="w-8 h-8" />
                  </div>
                  <p className="font-script text-2xl text-white font-bold max-w-[200px] mx-auto leading-tight">
                    Knowledge fuels <span className="text-[#FFC700]">better ideas.</span>
                  </p>
                </div>

                {/* Crown overhead */}
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-purple-400 text-3xl">
                  👑
                </div>
                {/* Paper plane */}
                <div className="absolute top-8 right-2 text-white text-xl transform rotate-12">
                  ✈
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Category Pills & Search Bar */}
      <section className="py-6 bg-[#0E0F15] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#FFC700] text-black font-bold shadow-md shadow-amber-500/20'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search insights..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#161822] border border-white/10 rounded-full pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#FFC700] placeholder-gray-500"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Featured Article Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div
            onClick={() => setSelectedArticle(featuredArticle)}
            className="group relative bg-[#161822] border border-[#282b3d] hover:border-[#FFC700] rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 cursor-pointer grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Image Column */}
            <div className="lg:col-span-6 relative h-64 sm:h-80 lg:h-auto overflow-hidden">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161822] via-transparent to-transparent lg:hidden"></div>
              
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-[#FFC700] text-black font-bold text-xs uppercase tracking-wider shadow">
                  FEATURED
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs text-[#FFC700] font-bold tracking-wider uppercase">
                  {featuredArticle.category}
                </span>

                <h2 className="text-2xl md:text-3xl font-bold text-white font-heading group-hover:text-[#FFC700] transition-colors">
                  {featuredArticle.title}
                </h2>

                <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
                  {featuredArticle.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-3">
                  <span>By {featuredArticle.author}</span>
                  <span>•</span>
                  <span>{featuredArticle.date}</span>
                  <span>•</span>
                  <span>{featuredArticle.readTime}</span>
                </div>

                <div className="flex items-center gap-1 font-bold text-[#FFC700] group-hover:translate-x-1 transition-transform">
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRegularArticles.map((article) => (
              <div
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="group relative bg-[#161822] border border-[#282b3d] hover:border-[#FFC700] rounded-2xl overflow-hidden shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-black/80 text-[#FFC700] border border-[#FFC700]/30 font-bold text-[10px] uppercase tracking-wider backdrop-blur-md">
                        {article.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-lg font-bold text-white font-heading group-hover:text-[#FFC700] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-gray-300 text-xs leading-relaxed line-clamp-2">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-white/5 flex items-center justify-between text-xs text-gray-400 mt-4">
                  <span>{article.date} • {article.readTime}</span>
                  <ArrowRight className="w-4 h-4 text-[#FFC700] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Newsletter Banner */}
      <section className="py-12 bg-[#0E0F15] border-y border-white/10 my-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-[#161822] border border-[#282b3d] rounded-2xl p-8 md:p-12 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Cursive Highlight */}
            <div className="lg:col-span-4">
              <p className="font-script text-2xl text-gray-300">Get Smarter.</p>
              <h2 className="text-3xl md:text-4xl font-black text-white font-heading">
                <YellowHighlight>Stay Ahead.</YellowHighlight>
              </h2>
            </div>

            {/* Center Newsletter Form */}
            <div className="lg:col-span-8 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-white font-heading">Subscribe to our Insights</h3>
                <p className="text-gray-400 text-xs md:text-sm">Fresh ideas, trends and strategies, straight to your inbox.</p>
              </div>

              {emailSubcribed ? (
                <div className="p-4 bg-amber-500/10 border border-[#FFC700] rounded-xl flex items-center gap-3 text-sm text-[#FFC700]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Thank you for subscribing! Check your inbox for our latest trends.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-grow">
                    <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full bg-[#0B0C10] border border-white/10 rounded-full pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#FFC700]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-[#FFC700] hover:bg-[#e6b300] text-black font-bold text-sm px-6 py-3 rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                  >
                    <span>Subscribe</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* "Why Follow Our Insights?" Bottom Section */}
      <section className="py-12 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-white font-heading">
              <YellowHighlight>Why Follow Our Insights?</YellowHighlight>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 bg-[#161822] border border-[#282b3d] rounded-2xl space-y-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#FFC700] flex items-center justify-center mx-auto sm:mx-0">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">Actionable Ideas</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Not just theory, but strategies you can use directly.
              </p>
            </div>

            <div className="p-6 bg-[#161822] border border-[#282b3d] rounded-2xl space-y-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mx-auto sm:mx-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">Industry Expertise</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Backed by real-world campaign and design experience.
              </p>
            </div>

            <div className="p-6 bg-[#161822] border border-[#282b3d] rounded-2xl space-y-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center mx-auto sm:mx-0">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">Creative Perspective</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Ideas that challenge the ordinary and drive growth.
              </p>
            </div>

            <div className="p-6 bg-[#161822] border border-[#282b3d] rounded-2xl space-y-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto sm:mx-0">
                <Rocket className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-heading">Future Focused</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Helping brands stay ahead of digital shifts.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Article Detail View Modal */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

    </div>
  );
};
