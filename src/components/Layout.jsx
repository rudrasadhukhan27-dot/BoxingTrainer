import React from 'react';
import { ArrowLeft } from 'lucide-react'; // <-- ADD THIS IMPORT

export const Layout = ({ 
  children, 
  showBackButton = false, 
  onBack, 
  title, 
  subtitle,
  maxWidth = "max-w-md" 
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-boxing-cream p-4 md:p-6 overflow-x-hidden">
      <div className={`${maxWidth} mx-auto w-full overflow-visible`}>
        {showBackButton && (
          <button
            onClick={onBack}
            className="mb-6 flex items-center gap-2 text-boxing-cream hover:text-white transition-colors"
          >
            <ArrowLeft /> Back {/* This needs the import */}
          </button>
        )}
        
        {title && (
          <>
            <h1 className="text-3xl md:text-4xl font-bold text-center mb-2 text-gradient-primary">
              {title}
            </h1>
            {subtitle && (
              <p className="text-center text-boxing-cream-light mb-6 md:mb-8 text-sm md:text-base">
                {subtitle}
              </p>
            )}
          </>
        )}
        
        <div className="overflow-visible">
          {children}
        </div>
      </div>
    </div>
  );
};