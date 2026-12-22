import Image from 'next/image';
import Link from 'next/link';
import { useContent } from '@/hooks/useContent';

export default function Hero() {
  const { content, loading } = useContent();

  if (loading || !content) {
    return (
      <section id="home" className="min-h-screen bg-blue-900 flex items-center justify-center">
        <div className="animate-pulse text-white">Loading...</div>
      </section>
    );
  }

  return (
    <section id="home" className="min-h-screen bg-blue-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-40 z-10 pointer-events-none"></div>
      <div className="absolute inset-0 z-0">
        <Link href="#about" className="absolute inset-0 block" aria-label="Go to About section">
          <Image
            src="/images-company.png"
            alt="Modern corporate building"
            fill
            className="object-cover"
            priority
          />
        </Link>
      </div>
      
      <div className="container mx-auto px-4 h-full flex items-center relative z-20">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            {content.hero.title}
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl">
            {content.hero.subtitle}
          </p>
          <button className="bg-white text-blue-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-colors">
            {content.hero.buttonText}
          </button>
        </div>
      </div>
    </section>
  );
}
