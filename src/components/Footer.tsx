import { useContent } from '@/hooks/useContent';

export default function Footer() {
  const { content, loading } = useContent();

  if (loading || !content) return null;

  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.445a5.5 5.5 0 019.336 0c.312.57.332 1.138.332 1.445 0 .307-.02.875-.332 1.445a5.5 5.5 0 01-9.336 0c-.312-.57-.332-1.138-.332-1.445 0-.307.02-.875.332-1.445zM10 11a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-xl font-bold">
                {content.company.name}
              </span>
            </div>
            <p className="text-blue-200 mb-4">
              {content.company.tagline}
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-2.9h2v-2.2c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.3v1.9h2.2l-.4 2.9h-1.8V22A10 10 0 0 0 22 12z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm11 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/>
                </svg>
              </a>
              <a href="https://x.com/" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3h3.9l5.1 6.9L17 3h4l-6.9 9.2L21 21h-3.9l-5.7-7.5L7 21H3l7.7-10.3L3 3z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {content.sections?.services?.heading || content.nav.services}
            </h3>
            <ul className="space-y-2 text-blue-200">
              {content.services.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-white">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {content.sections?.contact?.heading || content.nav.contact || 'Contact'}
            </h3>
            <ul className="space-y-2 text-blue-200">
              <li>{content.company.phone}</li>
              <li>{content.company.email}</li>
              <li>{content.company.address}</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-200">
          <p>&copy; 2024 {content.company.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}