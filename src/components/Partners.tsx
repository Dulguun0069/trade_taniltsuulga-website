import Image from 'next/image';
import { useContent } from '@/hooks/useContent';

export default function Partners() {
  const { content, loading } = useContent();

  if (loading || !content) return null;
  const partnersItems = Array.isArray(content.sections?.partners?.items)
    ? content.sections.partners.items
    : Array.isArray((content as { partners?: unknown }).partners)
    ? (content as { partners?: { image?: string; logo?: string; name?: string; id?: string | number }[] }).partners
    : [];

  return (
    <section id="partners" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">
            {content.sections?.partners?.heading || content.nav.partners}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {content.sections?.partners?.description || ''}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {partnersItems?.map((partner: any, idx: number) => (
            <div
              key={partner.id ?? idx}
              className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="relative w-32 h-16">
                <Image
                  src={partner.image || partner.logo || '/images/placeholder.png'}
                  alt={partner.name || 'Partner logo'}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}