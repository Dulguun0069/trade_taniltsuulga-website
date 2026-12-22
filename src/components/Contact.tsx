import { useContent } from '@/hooks/useContent';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';

export default function Contact() {
  const { content, loading } = useContent();
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const formatWorkingHours = () => {
    if (!content.contact?.hours) {
      return content.contact.workingHours || 'Hours not available';
    }

    const hours = content.contact.hours;
    const formatTime = (time: string) => {
      if (!time) return null;
      const [hours, minutes] = time.split(':');
      const hour = parseInt(hours);
      return `${hour}:${minutes}`;
    };

    const weekdayStart = formatTime(hours.weekdayStart || '08:00');
    const weekdayEnd = formatTime(hours.weekdayEnd || '18:00');
    const saturdayStart = formatTime(hours.saturdayStart || '10:00');
    const saturdayEnd = formatTime(hours.saturdayEnd || '16:00');
    const sundayStart = formatTime(hours.sundayStart || '');
    const sundayEnd = formatTime(hours.sundayEnd || '');

    // Bilingual day names
    const dayNames = {
      EN: {
        mondayFriday: 'Monday-Friday',
        saturday: 'Saturday',
        sunday: 'Sunday',
        closed: 'Closed'
      },
      MN: {
        mondayFriday: 'Даваа-Баасан',
        saturday: 'Бямба',
        sunday: 'Ням',
        closed: 'Хаалттай'
      }
    };

    const currentDayNames = dayNames[language];

    return (
      <div className="space-y-1">
        <div>{currentDayNames.mondayFriday}: {weekdayStart}-{weekdayEnd}</div>
        {saturdayStart && saturdayEnd && (
          <div>{currentDayNames.saturday}: {saturdayStart}-{saturdayEnd}</div>
        )}
        {sundayStart && sundayEnd ? (
          <div>{currentDayNames.sunday}: {sundayStart}-{sundayEnd}</div>
        ) : (
          <div>{currentDayNames.sunday}: {currentDayNames.closed}</div>
        )}
      </div>
    );
  };

  if (loading || !content) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        alert(content.sections?.contact?.successMessage || 'Thank you for your message. We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setSubmitStatus('error');
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      setSubmitStatus('error');
      console.error('Error submitting form:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">
            {content.sections?.contact?.heading || content.nav.contact}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {content.sections?.contact?.description || ''}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="fade-in" style={{ animationDelay: '120ms' }}>
            <h3 className="text-2xl font-bold text-blue-900 mb-6">
              {content.sections?.contact?.getInTouch || 'Get in Touch'}
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-blue-900">{content.sections?.contact?.email || 'Email'}</p>
                  <p className="text-gray-600">{content.contact.email}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-blue-900">{content.sections?.contact?.phone || 'Phone'}</p>
                  <p className="text-gray-600">{content.contact.phone}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-blue-900">{content.sections?.contact?.address || 'Address'}</p>
                  <div className="flex items-center gap-2">
                    <a 
                      href={`https://www.google.com/maps?q=${content.contact.map?.lat || 47.921944},${content.contact.map?.lng || 106.915278}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-blue-600 transition-colors duration-200 underline decoration-dotted hover:decoration-solid"
                    >
                      {content.contact.address}
                    </a>
                    <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 005.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-blue-900">{content.sections?.contact?.workingHours || 'Working Hours'}</p>
                  <div className="text-gray-600 text-sm">{formatWorkingHours()}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="fade-in" style={{ animationDelay: '240ms' }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  {content.sections?.contact?.fullName || 'Full Name'}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  {content.sections?.contact?.emailAddress || 'Email Address'}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  {content.sections?.contact?.phoneNumber || 'Phone Number'}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  {content.sections?.contact?.message || 'Message'}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                  isSubmitting
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isSubmitting ? 'Sending...' : (content.sections?.contact?.sendMessage || 'Send Message')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}