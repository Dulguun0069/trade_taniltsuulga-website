'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useContent } from '@/hooks/useContent';

export default function NewsCarousel() {
  const { content, loading } = useContent();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [expandedDescriptions, setExpandedDescriptions] = useState<Set<number>>(new Set());
  const carouselRef = useRef<HTMLDivElement>(null);

  // Handle loading state properly without conditional hooks
  const newsItems = content?.news || [];
  const hasNews = !loading && newsItems.length > 0;
  const maxIndex = Math.max(0, newsItems.length - 3); // Show 3 items at a time on desktop

  const nextSlide = () => {
    setCurrentIndex(prev => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex(prev => Math.max(prev - 1, 0));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.min(Math.max(index, 0), maxIndex));
  };

  const toggleDescription = (itemId: number) => {
    setExpandedDescriptions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const isDescriptionExpanded = (itemId: number) => {
    return expandedDescriptions.has(itemId);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  useEffect(() => {
    if (carouselRef.current && hasNews) {
      const scrollAmount = currentIndex * (carouselRef.current.children[0] as HTMLElement)?.offsetWidth || 0;
      carouselRef.current.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  }, [currentIndex, hasNews]);

  // Show loading state or empty state
  if (loading) {
    return (
      <section id="news" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="h-10 bg-gray-200 rounded animate-pulse w-64 mx-auto mb-4"></div>
            <div className="h-6 bg-gray-200 rounded animate-pulse w-96 mx-auto"></div>
          </div>
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="h-48 bg-gray-200 animate-pulse"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-200 rounded animate-pulse mb-2 w-24"></div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse mb-3 w-full"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!hasNews) {
    return (
      <section id="news" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">
              {content?.sections?.news?.heading || content?.nav.news || 'Latest News'}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {content?.sections?.news?.description || 'Stay updated with our latest developments and industry insights'}
            </p>
          </div>
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg">
              <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <p>No news items available yet.</p>
              <p className="text-sm mt-2">Please check back later for updates.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="news" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">
            {content.sections?.news?.heading || content.nav.news}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {content.sections?.news?.description || ''}
          </p>
        </div>

        <div className="relative">
          {/* Navigation Arrows */}
          {newsItems.length > 3 && (
            <>
              <button
                onClick={prevSlide}
                disabled={currentIndex === 0}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all -ml-4 hidden md:flex items-center justify-center"
                aria-label="Previous news"
              >
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={nextSlide}
                disabled={currentIndex >= maxIndex}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all -mr-4 hidden md:flex items-center justify-center"
                aria-label="Next news"
              >
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Carousel Container */}
          <div className="overflow-hidden mx-0 md:mx-8">
            <div
              ref={carouselRef}
              className="flex gap-6 transition-transform duration-300 ease-in-out md:scroll-smooth"
              style={{ transform: `translateX(-${currentIndex * 33.333}%)` }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {newsItems.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-2"
                  style={{ scrollSnapAlign: 'start' }}
                >
                  <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow h-full group">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="text-sm text-blue-600 mb-2 font-medium">
                        {new Date(item.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'numeric',
                          day: 'numeric'
                        }).replace(/(\d+)\/(\d+)\/(\d{4})/, '$1/$2 $3')}
                      </div>
                      <h3 className="text-xl font-bold text-blue-900 mb-3 line-clamp-2 group-hover:text-blue-700 transition-colors">
                        {item.title}
                      </h3>
                      <div className="flex-grow">
                        <div className={`transition-all duration-300 ${isDescriptionExpanded(item.id) ? 'max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-transparent' : 'max-h-24 overflow-hidden'}`}>
                          <p className="text-gray-600 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        {item.description.length > 100 && (
                          <button
                            onClick={() => toggleDescription(item.id)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-2 focus:outline-none transition-colors duration-200"
                          >
                            {isDescriptionExpanded(item.id) ? 'See less...' : 'See more...'}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          {newsItems.length > 3 && (
            <div className="flex justify-center mt-8 gap-2">
              {Array.from({ length: maxIndex + 1 }, (_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === currentIndex
                      ? 'bg-blue-600 w-8'
                      : 'bg-gray-300 hover:bg-gray-400 w-2'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          )}

          {/* Mobile swipe indicator */}
          {newsItems.length > 1 && (
            <div className="md:hidden text-center mt-4 text-sm text-gray-500">
              <p>👆 Swipe left or right to navigate</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}