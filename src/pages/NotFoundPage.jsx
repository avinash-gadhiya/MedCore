import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Stethoscope } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="w-full bg-background flex flex-col flex-grow items-center justify-center py-20 px-4 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-16 h-16 bg-primary-container text-primary flex items-center justify-center mx-auto">
          <Stethoscope className="w-8 h-8" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-headline font-bold text-on-surface">404</h1>
        <h2 className="text-xl font-semibold text-on-surface">Page Not Found</h2>
        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
          The medical page or resource you are looking for might have been moved, renamed, or is temporarily unavailable.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            to="/"
            className="px-6 py-2.5 bg-primary text-on-primary text-xs sm:text-sm font-semibold flex items-center gap-2 hover:bg-primary-hover transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            to="/services"
            className="px-5 py-2.5 border border-outline-variant text-on-surface text-xs sm:text-sm font-semibold hover:bg-surface-container transition-colors"
          >
            View Services
          </Link>
        </div>
      </div>
    </div>
  );
}
