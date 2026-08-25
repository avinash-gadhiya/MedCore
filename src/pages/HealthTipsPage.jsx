import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  User, 
  CheckCircle2, 
  ChevronRight,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { api } from '../services/api';
import { HEALTH_TIPS } from '../data/medcoreData';

export default function HealthTipsPage() {
  const [tips, setTips] = useState(HEALTH_TIPS);
  const [selectedTip, setSelectedTip] = useState(HEALTH_TIPS[0]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(false);

  const categories = ['All', 'Nutrition', 'Technology'];

  useEffect(() => {
    async function loadTips() {
      setLoading(true);
      try {
        const list = await api.getHealthTips(activeCategory);
        setTips(list);
        if (list.length > 0 && !list.find(t => t.id === selectedTip.id)) {
          setSelectedTip(list[0]);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadTips();
  }, [activeCategory]);

  return (
    <div className="w-full bg-background flex flex-col flex-grow py-6 sm:py-10 px-4 sm:px-6 lg:px-8 pb-24 md:pb-12">
      <main className="max-w-6xl mx-auto w-full space-y-6 sm:space-y-10">
        {/* Page Header */}
        <div className="border-b border-outline-variant pb-4 sm:pb-6">
          <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary mb-1">Clinical Publication & Research</div>
          <h1 className="text-2xl sm:text-4xl font-headline font-semibold text-on-surface tracking-tight mb-1 sm:mb-2">
            Health Tips & Medical Insights
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl">
            Evidence-based preventative guidance, nutritional protocols, and technology integrations authored by MedCore clinical physicians.
          </p>
        </div>

        {/* Categories */}
        <div className="flex gap-2 border-b border-outline-variant pb-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-none transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container text-on-surface hover:bg-surface-container-high border border-outline-variant'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Article Reader */}
        {selectedTip && (
          <section className="bg-surface-container border border-outline-variant grid grid-cols-1 lg:grid-cols-12 shadow-sm">
            {/* Article Image */}
            <div className="lg:col-span-5 bg-background relative h-52 sm:h-72 lg:h-auto overflow-hidden">
              <img 
                src={selectedTip.image} 
                alt={selectedTip.title}
                className="w-full h-full object-cover" 
              />
              <div className="absolute top-3 left-3 bg-primary text-on-primary text-[10px] sm:text-xs font-semibold px-2.5 py-1">
                {selectedTip.category}
              </div>
            </div>

            {/* Article Content */}
            <div className="lg:col-span-7 p-4 sm:p-8 lg:p-10 flex flex-col justify-between space-y-4 sm:space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-on-surface-variant mb-2 sm:mb-3">
                  <span className="flex items-center gap-1 font-semibold text-on-surface">
                    <User className="w-3.5 h-3.5 text-primary" />
                    <span>{selectedTip.author}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-secondary" />
                    <span>{selectedTip.date}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-secondary" />
                    <span>{selectedTip.readTime}</span>
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-headline font-semibold text-on-surface mb-3 sm:mb-4 leading-snug">
                  {selectedTip.title}
                </h2>

                <p className="text-xs sm:text-sm font-semibold text-primary mb-4 sm:mb-6 italic border-l-2 border-primary pl-3">
                  "{selectedTip.summary}"
                </p>

                <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-on-surface-variant font-body leading-relaxed">
                  {selectedTip.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="pt-4 sm:pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-2 text-[11px] sm:text-xs text-secondary">
                  <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0" />
                  <span>Reviewed by MedCore Editorial Board</span>
                </div>
                <div className="flex gap-2">
                  <Link
                    to={`/tips/${selectedTip.id}`}
                    className="px-4 py-2 border border-outline-variant hover:bg-surface-container text-xs font-semibold text-center"
                  >
                    Permalink
                  </Link>
                  <Link
                    to="/book"
                    className="px-5 py-2 bg-primary text-on-primary text-xs font-semibold hover:bg-primary-hover transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Book Consult</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* All Articles Grid */}
        <section className="space-y-4 sm:space-y-6">
          <div className="flex justify-between items-center border-b border-outline-variant pb-2 sm:pb-3">
            <h3 className="text-lg sm:text-xl font-headline font-semibold text-on-surface">
              More Clinical Insights
            </h3>
            <span className="text-xs text-secondary font-medium">
              {tips.length} articles
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {tips.map((tip) => {
              const isCurrent = tip.id === selectedTip.id;
              return (
                <div
                  key={tip.id}
                  onClick={() => {
                    setSelectedTip(tip);
                    window.scrollTo({ top: 120, behavior: 'smooth' });
                  }}
                  className={`bg-surface-container border p-4 sm:p-5 flex gap-3 sm:gap-4 cursor-pointer transition-all ${
                    isCurrent 
                      ? 'border-primary shadow-md bg-surface-container-high' 
                      : 'border-outline-variant hover:border-primary'
                  }`}
                >
                  <img 
                    src={tip.image} 
                    alt={tip.title} 
                    className="w-20 h-20 sm:w-28 sm:h-28 object-cover shrink-0 border border-outline-variant"
                  />
                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center justify-between text-[10px] sm:text-[11px] mb-1">
                        <span className="font-bold text-primary uppercase">{tip.category}</span>
                        <span className="text-secondary">{tip.date}</span>
                      </div>
                      <h4 className="font-headline font-semibold text-xs sm:text-sm text-on-surface line-clamp-2">
                        {tip.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-on-surface-variant line-clamp-2 mt-1 leading-normal">
                        {tip.summary}
                      </p>
                    </div>
                    <div className="text-[11px] sm:text-xs text-primary font-semibold flex items-center gap-1 pt-1.5 sm:pt-2">
                      <span>{isCurrent ? 'Now Reading' : 'Read Article'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
