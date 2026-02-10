import React from 'react';
import { ChevronRight } from 'lucide-react';

const HomePage = ({ setPage }) => {
  return (

    
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-4 md:p-6 flex flex-col items-center justify-center overflow-hidden">
      <div className="w-full max-w-6xl mx-auto"> {/* Increased max-width */}
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient-primary">
          BOXING TIMER PRO
        </h1>
        <p className="text-center text-boxing-cream-light mb-8 md:mb-12 text-base md:text-lg">
          Choose Your Training Mode
        </p>

        
        
        {/* Fixed Carousel Container */}
        <div className="relative w-full px-2 md:px-4">
          {/* Main Carousel */}
          <div className="flex gap-4 md:gap-6 overflow-x-auto pb-6 snap-x snap-mandatory w-full scrollbar-hide">
            {/* Standard Timer Card */}
            <div
              onClick={() => setPage('standard-timer')}
              className="flex-shrink-0 snap-center cursor-pointer transform transition-all hover:scale-[1.02] w-[calc(100vw-60px)] md:w-[320px] lg:w-[350px]"
            >
              <div className="card-primary h-56 md:h-64 flex flex-col justify-between p-5 md:p-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-2 md:mb-3 text-boxing-cream">Standard Timer</h2>
                  <p className="text-boxing-cream-light text-sm md:text-base">
                    Classic boxing timer with customizable rounds
                  </p>
                </div>
                <div className="flex justify-end">
                  <ChevronRight size={32} className="text-yellow-400 md:w-10 md:h-10" />
                </div>
              </div>
            </div>

            {/* Technical Practice Card */}
            <div
              onClick={() => setPage('technical-home')}
              className="flex-shrink-0 snap-center cursor-pointer transform transition-all hover:scale-[1.02] w-[calc(100vw-60px)] md:w-[320px] lg:w-[350px]"
            >
              <div className="card-secondary h-56 md:h-64 flex flex-col justify-between p-5 md:p-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-2 md:mb-3 text-boxing-cream">Technical Practice</h2>
                  <p className="text-boxing-cream-light text-sm md:text-base">
                    Drill-based training for skills development
                  </p>
                </div>
                <div className="flex justify-end">
                  <ChevronRight size={32} className="text-red-400 md:w-10 md:h-10" />
                </div>
              </div>
            </div>

            {/* Info Card */}
            <div
              onClick={() => setPage('info')}
              className="flex-shrink-0 snap-center cursor-pointer transform transition-all hover:scale-[1.02] w-[calc(100vw-60px)] md:w-[320px] lg:w-[350px]"
            >
              <div className="card-primary h-56 md:h-64 flex flex-col justify-between p-5 md:p-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-2 md:mb-3 text-boxing-cream">Movement Guide</h2>
                  <p className="text-boxing-cream-light text-sm md:text-base">
                    Learn all drill abbreviations & techniques
                  </p>
                </div>
                <div className="flex justify-end">
                  <ChevronRight size={32} className="text-yellow-400 md:w-10 md:h-10" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <div className="flex justify-center gap-2 mt-4">
            <div className="w-3 h-3 rounded-full bg-boxing-red"></div>
            <div className="w-3 h-3 rounded-full bg-gray-600"></div>
            <div className="w-3 h-3 rounded-full bg-gray-600"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;