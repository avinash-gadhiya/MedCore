import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  CheckCircle2, 
  ArrowRight, 
  AlertCircle, 
  BookOpen 
} from 'lucide-react';
import { api } from '../services/api';

export default function HealthTipDetailPage() {
  const { id } = useParams();
  const [tip, setTip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadTip() {
      setLoading(true);
      try {
        const item = await api.getHealthTipById(id);
        setTip(item);
        setError(null);
      } catch (err) {
        setError(`Article '${id}' not found.`);
      } finally {
        setLoading(false);
      }
    }
    loadTip();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="inline-block animate-spin w-8 h-8 border-4 border-primary border-t-transparent mb-4"></div>
        <p className="text-sm text-on-surface-variant font-semibold">Loading article...</p>
      </div>
    );
  }

  if (error || !tip) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-error mx-auto" />
        <h2 className="text-2xl font-headline font-semibold text-on-surface">Article Not Found</h2>
        <p className="text-sm text-on-surface-variant">{error || 'The requested clinical insight article could not be found.'}</p>
        <Link to="/tips" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-on-primary text-xs font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Health Tips</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-background flex flex-col flex-grow py-6 sm:py-10 px-4 sm:px-6 lg:px-8 pb-24 md:pb-12">
      <main className="max-w-4xl mx-auto w-full space-y-8">
        <Link to="/tips" className="hover:text-primary transition-colors inline-flex items-center gap-1.5 text-xs text-on-surface-variant font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Health Tips</span>
        </Link>

        {/* Article Container */}
        <article className="bg-surface-container border border-outline-variant p-6 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-primary bg-background px-2.5 py-1 border border-outline-variant">
              {tip.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-headline font-semibold text-on-surface leading-tight">
              {tip.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-xs text-on-surface-variant pt-1 border-t border-outline-variant">
              <span className="flex items-center gap-1 font-semibold text-on-surface">
                <User className="w-3.5 h-3.5 text-primary" />
                <span>{tip.author}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-secondary" />
                <span>{tip.date}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-secondary" />
                <span>{tip.readTime}</span>
              </span>
            </div>
          </div>

          <div className="h-64 sm:h-96 w-full overflow-hidden border border-outline-variant">
            <img src={tip.image} alt={tip.title} className="w-full h-full object-cover" />
          </div>

          <p className="text-sm sm:text-base font-semibold text-primary italic border-l-4 border-primary pl-4 py-1">
            "{tip.summary}"
          </p>

          <div className="space-y-4 text-xs sm:text-base text-on-surface-variant font-body leading-relaxed">
            {tip.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-tertiary font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>MedCore Peer-Reviewed Clinical Publication</span>
            </div>
            <Link
              to="/book"
              className="px-6 py-2.5 bg-primary text-on-primary text-xs font-semibold hover:bg-primary-hover transition-colors flex items-center gap-2"
            >
              <span>Schedule Consult with {tip.author.split(',')[0]}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
