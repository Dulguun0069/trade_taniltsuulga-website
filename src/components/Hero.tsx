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
      <div className="absolute inset-0 z-0">
        <Link href="#about" className="absolute inset-0 block" aria-label="Go to About section">
          <Image
            src="/images/company.png"
            alt="Modern corporate building"
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </Link>
      </div>
      <div
  className="absolute inset-0 z-10 pointer-events-none"
  style={{
    background: `
      linear-gradient(
        to right,
        rgba(23, 37, 84, 0.85) 0%,
        rgba(23, 37, 84, 0.75) 50%,
        rgba(23, 37, 84, 0.85) 100%
      )
    `,
  }}
></div>




      <div className="container mx-auto px-4 h-full flex items-center relative z-20">
        <div className="max-w-4xl mt-48">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight fade-in">
            {content.hero.title}
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl fade-in" style={{ animationDelay: '150ms' }}>
            {content.hero.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}