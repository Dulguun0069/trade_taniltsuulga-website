import Image from 'next/image';
import { useContent } from '@/hooks/useContent';

export default function News() {
  const { content, loading } = useContent();

  if (loading || !content) return null;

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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.news.map((item, idx) => (
            <article key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow fade-in" style={{ animationDelay: `${idx * 120}ms` }}>
              <div className="relative h-48">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-blue-600 mb-2">
                  {new Date(item.date).toLocaleDateString()}
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}