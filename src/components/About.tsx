import Image from 'next/image';
import { useContent } from '@/hooks/useContent';

export default function About() {
  const { content, loading } = useContent();

  if (loading || !content) return null;

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-blue-900 mb-6 fade-in">
              {content.about.title}
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed fade-in" style={{ animationDelay: '120ms' }}>
              {content.about.description}
            </p>
            
            <div className="grid grid-cols-3 gap-4 mb-8">
              {content.about.highlights.map((highlight, index) => (
                <div key={index} className="text-center p-4 bg-blue-50 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:bg-blue-100 hover:shadow-md fade-in" style={{ animationDelay: `${index * 120}ms` }}>
                  <div className="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                    {highlight}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative h-96 rounded-lg overflow-hidden shadow-lg transition-shadow duration-300 group hover:shadow-xl">
            <Image
              src={content.about.image}
              alt="About our company"
              fill
              className="object-cover transform transition-transform duration-300 group-hover:scale-[1.03] group-hover:brightness-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}