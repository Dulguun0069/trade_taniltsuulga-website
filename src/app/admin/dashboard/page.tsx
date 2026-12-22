'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useContent } from '@/hooks/useContent';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAdminForm } from '@/hooks/useAdminForm';
import IconPicker from '@/components/IconPicker';

interface MultilingualContent {
  languages: {
    EN: any;
    MN: any;
  };
}

// Modern UI Components
const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-200 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, variant = 'primary', onClick, disabled = false, className = '' }: {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) => {
  const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500'
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

const Input = ({ label, value, onChange, placeholder, type = 'text', className = '', required = false, step, min, max }: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  required?: boolean;
  step?: string;
  min?: string;
  max?: string;
}) => {
  const [localValue, setLocalValue] = useState(value);
  
  // Update local value when prop changes
  useEffect(() => {
    setLocalValue(value);
  }, [value]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    onChange(e);
  };
  
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        value={localValue}
        onChange={handleChange}
        placeholder={placeholder}
        step={step}
        min={min}
        max={max}
        className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${className}`}
      />
    </div>
  );
};

const Textarea = ({ label, value, onChange, placeholder, rows = 3, className = '', required = false }: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
  required?: boolean;
}) => {
  const [localValue, setLocalValue] = useState(value);
  
  // Update local value when prop changes
  useEffect(() => {
    setLocalValue(value);
  }, [value]);
  
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    onChange(e);
  };
  
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <textarea
        value={localValue}
        onChange={handleChange}
        placeholder={placeholder}
        rows={rows}
        className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical ${className}`}
      />
    </div>
  );
};

const Sidebar = ({ activeTab, setActiveTab, onLogout, content, language }: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  content: any;
  language: string;
}) => {
  const t = content.languages[language].admin.navigation;
  
  const menuItems = [
    { id: 'hero', label: t?.hero || 'Hero', icon: '' },
    { id: 'about', label: t?.about || 'About', icon: '' },
    { id: 'services', label: t?.services || 'Services', icon: '' },
    { id: 'partners', label: t?.partners || 'Partners', icon: '' },
    { id: 'news', label: t?.news || 'News', icon: '' },
    { id: 'contact', label: t?.contact || 'Contact', icon: '' },
  ];

  const dashboardT = content.languages[language].admin?.dashboard || {};

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{dashboardT?.subtitle || 'Admin Panel'}</h2>
            <p className="text-sm text-gray-500">{dashboardT?.title || 'Dashboard'}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
              activeTab === item.id
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span className="font-medium">{dashboardT?.logout || 'Logout'}</span>
        </button>
      </div>
    </div>
  );
};

const ImageUploader = ({ label, value, onChange, previewUrl }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  previewUrl?: string;
}) => {
  const [dragOver, setDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const uploadFile = async (file: File) => {
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const token = localStorage.getItem('adminToken');
      console.log('Token found:', token ? 'Yes' : 'No');
      console.log('Token value:', token?.substring(0, 20) + '...'); // Log first 20 chars for security
      
      if (!token) {
        console.error('No token found in localStorage');
        alert('Please log in again - no authentication token found');
        return;
      }

      // Test token validation
      try {
        const testResponse = await fetch('/api/verify-token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
        console.log('Token validation test:', testResponse.status);
      } catch (testError) {
        console.log('Token validation test failed:', testError);
      }

      console.log('Making upload request...');
      console.log('Request headers will include:', `Bearer ${token?.substring(0, 20)}...`);
      
      // Try with FormData and manual header setting
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      
      // Alternative: Try with URL parameter instead of header
      if (response.status === 401) {
        console.log('Header auth failed, trying URL parameter...');
        const response2 = await fetch(`/api/upload?token=${token}`, {
          method: 'POST',
          body: formData
        });
        console.log('URL param auth response:', response2.status);
        if (response2.status === 200) {
          return response2.json();
        }
      }

      console.log('Upload response status:', response.status);
      console.log('Upload response headers:', Object.fromEntries(response.headers.entries()));
      
      const data = await response.json();
      console.log('Upload response data:', data);
      
      if (data.success) {
        onChange(data.url);
      } else {
        console.error('Upload failed:', data.error);
        alert(`Upload failed: ${data.error}`);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert(`Upload error: ${error}`);
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      uploadFile(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        uploadFile(file);
      }
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="space-y-3">
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors relative ${
            dragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
          } ${isUploading ? 'opacity-75' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {isUploading && (
            <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          )}
          {previewUrl ? (
            <div className="space-y-3">
              <img src={previewUrl} alt="Preview" className="max-h-32 mx-auto rounded-lg shadow-md" />
              <p className="text-sm text-gray-600">Drag and drop to replace</p>
            </div>
          ) : (
            <div className="space-y-2">
              <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-sm text-gray-600">Drag and drop an image here, or click to browse</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer text-blue-600 hover:text-blue-500 text-sm font-medium"
              >
                Choose file
              </label>
            </div>
          )}
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Or paste image URL here"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
    </div>
  );
};

export default function AdminDashboard() {
  const router = useRouter();
  const { fullContent, updateContent, loading } = useContent();
  const { language } = useLanguage();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('hero');
  const [activeLanguage, setActiveLanguage] = useState(language);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Use the optimized admin form hook
  const {
    formData,
    updateFormData,
    handleManualSave,
    isAutoSaving,
    saveStatus,
  } = useAdminForm(fullContent, updateContent, 2000);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin');
      return;
    }
    setIsAuthenticated(true);
  }, [router]);

  useEffect(() => {
    setActiveLanguage(language);
  }, [language]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/admin');
  };

  if (!isAuthenticated || loading || !formData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  const currentLangContent = formData.languages[activeLanguage as 'EN' | 'MN'];
  const adminT = formData.languages[activeLanguage as 'EN' | 'MN'].admin || {};

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout}
        content={formData}
        language={activeLanguage}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{adminT.dashboard?.title || 'Admin Dashboard'}</h1>
              <p className="text-gray-600">{adminT.dashboard?.subtitle || 'Manage your website content'}</p>
            </div>
            <div className="flex items-center space-x-4">
              {/* Language Switcher */}
              <select
                value={activeLanguage}
                onChange={(e) => setActiveLanguage(e.target.value as 'EN' | 'MN')}
                className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="EN">🇺🇸 English</option>
                <option value="MN">🇲🇳 Mongolian</option>
              </select>
              
              {/* Save Status */}
              {saveStatus && (
                <div className={`px-3 py-1 rounded-full text-sm ${
                  saveStatus.type === 'success' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {saveStatus.message}
                </div>
              )}
              
              {/* Auto-save Indicator */}
              {isAutoSaving && (
                <div className="flex items-center space-x-2 text-blue-600">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <span className="text-sm">Auto-saving...</span>
                </div>
              )}
              
              {/* Manual Save Button */}
              <Button onClick={handleManualSave} disabled={isAutoSaving}>
                {isAutoSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6">
          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            {activeTab === 'hero' && (
              <div className="space-y-6">
                <Card>
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">{adminT.navigation?.hero || 'Hero Section'}</h2>
                    <p className="text-gray-600 mt-1">{adminT.sections?.hero?.title || 'Manage hero section content'}</p>
                  </div>
                  <div className="p-6 space-y-6">
                    <Input
                      label={adminT.sections?.hero?.heroTitle || 'Hero Title'}
                      value={currentLangContent.hero?.title || ''}
                      onChange={(e) => updateFormData(`languages.${activeLanguage}.hero.title`, e.target.value)}
                      placeholder={`${adminT.sections?.hero?.heroTitle || 'Hero Title'} оруулах...`}
                      required
                    />
                    <Textarea
                      label={adminT.sections?.hero?.heroSubtitle || 'Hero Subtitle'}
                      value={currentLangContent.hero?.subtitle || ''}
                      onChange={(e) => updateFormData(`languages.${activeLanguage}.hero.subtitle`, e.target.value)}
                      placeholder={`${adminT.sections?.hero?.heroSubtitle || 'Hero Subtitle'} оруулах...`}
                      required
                    />
                    <ImageUploader
                      label={adminT.sections?.hero?.heroImage || 'Hero Image'}
                      value={currentLangContent.hero?.image || ''}
                      onChange={(value) => updateFormData(`languages.${activeLanguage}.hero.image`, value)}
                      previewUrl={currentLangContent.hero?.image || ''}
                    />
                  </div>
                </Card>
              </div>
            )}

            {/* About Section */}
            {activeTab === 'about' && (
              <div className="space-y-6">
                <Card>
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">{adminT.navigation.about}</h2>
                    <p className="text-gray-600 mt-1">{adminT.sections.about.title}</p>
                  </div>
                  <div className="p-6 space-y-6">
                    <Input
                      label={adminT.sections?.about?.aboutTitle || 'About Title'}
                      value={currentLangContent.about?.title || ''}
                      onChange={(e) => updateFormData(`languages.${activeLanguage}.about.title`, e.target.value)}
                      placeholder={`${adminT.sections?.about?.aboutTitle || 'About Title'} оруулах...`}
                      required
                    />
                    <Textarea
                      label={adminT.sections?.about?.aboutDescription || 'About Description'}
                      value={currentLangContent.about?.description || ''}
                      onChange={(e) => updateFormData(`languages.${activeLanguage}.about.description`, e.target.value)}
                      placeholder={`${adminT.sections?.about?.aboutDescription || 'About Description'} оруулах...`}
                      rows={4}
                      required
                    />
                    <ImageUploader
                      label={adminT.sections?.about?.aboutImage || 'About Image'}
                      value={currentLangContent.about?.image || ''}
                      onChange={(value) => updateFormData(`languages.${activeLanguage}.about.image`, value)}
                      previewUrl={currentLangContent.about?.image || ''}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {currentLangContent.about?.highlights?.map((highlight: string, index: number) => (
                        <Input
                          key={index}
                          label={`Highlight ${index + 1}`}
                          value={highlight || ''}
                          onChange={(e) => updateFormData(`languages.${activeLanguage}.about.highlights.${index}`, e.target.value)}
                          placeholder={`Highlight ${index + 1} оруулах...`}
                        />
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Services Section */}
            {activeTab === 'services' && (
              <div className="space-y-6">
                <Card>
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">{adminT.navigation.services}</h2>
                    <p className="text-gray-600 mt-1">{adminT.sections?.services?.title || 'Manage services'}</p>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {currentLangContent.services?.map((service: any, index: number) => (
                        <div key={service.id} className="border border-gray-200 rounded-lg p-4">
                          <h3 className="font-semibold text-gray-900 mb-3">Service {index + 1}</h3>
                          <div className="space-y-4">
                            <Input
                              label="Title"
                              value={service.title || ''}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.services.${index}.title`, e.target.value)}
                              placeholder="Service title"
                              required
                            />
                            <Textarea
                              label="Description"
                              value={service.description || ''}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.services.${index}.description`, e.target.value)}
                              placeholder="Service description"
                              rows={3}
                              required
                            />
                            <IconPicker
                              label="Icon"
                              value={service.icon || ''}
                              onChange={(value) => updateFormData(`languages.${activeLanguage}.services.${index}.icon`, value)}
                              required
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Partners Section */}
            {activeTab === 'partners' && (
              <div className="space-y-6">
                <Card>
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900">{adminT.navigation.partners}</h2>
                        <p className="text-gray-600 mt-1">{adminT.sections?.partners?.title || 'Manage partner logos'}</p>
                      </div>
                      <button
                        onClick={() => {
                          const newPartner = {
                            id: Date.now(),
                            name: '',
                            image: '',
                            logo: ''
                          };
                          
                          // Get current partners array
                          const currentPartners = Array.isArray(currentLangContent.sections?.partners?.items)
                            ? [...currentLangContent.sections.partners.items]
                            : Array.isArray(currentLangContent.partners)
                            ? [...currentLangContent.partners]
                            : [];
                          
                          currentPartners.push(newPartner);
                          
                          // Update both possible paths for consistency
                          if (currentLangContent.sections?.partners) {
                            updateFormData(`languages.${activeLanguage}.sections.partners.items`, currentPartners);
                          } else {
                            updateFormData(`languages.${activeLanguage}.partners`, currentPartners);
                          }
                        }}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Partner
                      </button>
                    </div>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {(
                        Array.isArray(currentLangContent.sections?.partners?.items)
                          ? currentLangContent.sections.partners.items
                          : currentLangContent.partners || []
                      )?.map((partner: any, index: number) => (
                        <div key={partner.id || index} className="border border-gray-200 rounded-lg p-4 relative">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="font-semibold text-gray-900">Partner {index + 1}</h3>
                            <button
                              onClick={() => {
                                const currentPartners = Array.isArray(currentLangContent.sections?.partners?.items)
                                  ? [...currentLangContent.sections.partners.items]
                                  : Array.isArray(currentLangContent.partners)
                                  ? [...currentLangContent.partners]
                                  : [];
                                
                                currentPartners.splice(index, 1);
                                
                                if (currentLangContent.sections?.partners) {
                                  updateFormData(`languages.${activeLanguage}.sections.partners.items`, currentPartners);
                                } else {
                                  updateFormData(`languages.${activeLanguage}.partners`, currentPartners);
                                }
                              }}
                              className="text-red-600 hover:text-red-800 transition-colors"
                              title="Delete partner"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                          <div className="space-y-4">
                            <Input
                              label="Name"
                              value={partner.name || ''}
                              onChange={(e) => {
                                const basePath = Array.isArray(currentLangContent.sections?.partners?.items)
                                  ? `languages.${activeLanguage}.sections.partners.items.${index}`
                                  : `languages.${activeLanguage}.partners.${index}`;
                                updateFormData(`${basePath}.name`, e.target.value);
                              }}
                              placeholder="Partner name"
                              required
                            />
                            <ImageUploader
                              label="Logo"
                              value={partner.image || partner.logo || ''}
                              onChange={(value) => {
                                const basePath = Array.isArray(currentLangContent.sections?.partners?.items)
                                  ? `languages.${activeLanguage}.sections.partners.items.${index}`
                                  : `languages.${activeLanguage}.partners.${index}`;
                                updateFormData(`${basePath}.image`, value);
                                updateFormData(`${basePath}.logo`, value);
                              }}
                              previewUrl={partner.image || partner.logo || ''}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    {(!Array.isArray(currentLangContent.sections?.partners?.items) && !Array.isArray(currentLangContent.partners)) && (
                      <div className="text-center py-12 text-gray-500">
                        <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <p>No partners yet. Click "Add Partner" to create your first partner.</p>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            )}

            {/* News Section */}
            {activeTab === 'news' && (
              <div className="space-y-6">
                <Card>
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900">{adminT.navigation.news}</h2>
                        <p className="text-gray-600 mt-1">{adminT.sections?.news?.title || 'Manage news articles'}</p>
                      </div>
                      <button
                        onClick={() => {
                          const newArticle = {
                            id: Date.now(),
                            title: '',
                            description: '',
                            image: '',
                            date: new Date().toISOString().split('T')[0]
                          };
                          const currentNews = [...(currentLangContent.news || [])];
                          currentNews.push(newArticle);
                          updateFormData(`languages.${activeLanguage}.news`, currentNews);
                        }}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add News Item
                      </button>
                    </div>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {currentLangContent.news?.map((article: any, index: number) => (
                        <div key={article.id || index} className="border border-gray-200 rounded-lg p-4 relative">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="font-semibold text-gray-900">Article {index + 1}</h3>
                            <button
                              onClick={() => {
                                const currentNews = [...(currentLangContent.news || [])];
                                currentNews.splice(index, 1);
                                updateFormData(`languages.${activeLanguage}.news`, currentNews);
                              }}
                              className="text-red-600 hover:text-red-800 transition-colors"
                              title="Delete article"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                          <div className="space-y-4">
                            <Input
                              label="Title"
                              value={article.title || ''}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.news.${index}.title`, e.target.value)}
                              placeholder="Article title"
                              required
                            />
                            <Textarea
                              label="Description"
                              value={article.description || ''}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.news.${index}.description`, e.target.value)}
                              placeholder="Article description"
                              rows={3}
                              required
                            />
                            <ImageUploader
                              label="Image"
                              value={article.image || ''}
                              onChange={(value) => updateFormData(`languages.${activeLanguage}.news.${index}.image`, value)}
                              previewUrl={article.image || ''}
                            />
                            <Input
                            label="Date"
                            type="date"
                            value={article.date ? (typeof article.date === 'string' ? article.date : new Date(article.date).toISOString().split('T')[0]) : ''}
                            onChange={(e) => updateFormData(`languages.${activeLanguage}.news.${index}.date`, e.target.value)}
                            required
                          />
                          </div>
                        </div>
                      ))}
                    </div>
                    {(!currentLangContent.news || currentLangContent.news.length === 0) && (
                      <div className="text-center py-12 text-gray-500">
                        <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                        <p>No news items yet. Click "Add News Item" to create your first article.</p>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            )}

            {/* Contact Section */}
            {activeTab === 'contact' && (
              <div className="space-y-6">
                <Card>
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">{adminT.navigation.contact}</h2>
                    <p className="text-gray-600 mt-1">{adminT.sections?.contact?.title || 'Manage contact information'}</p>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Contact Information</h3>
                        <div className="space-y-4">
                          <Input
                            label="Phone"
                            value={currentLangContent.contact?.phone || ''}
                            onChange={(e) => updateFormData(`languages.${activeLanguage}.contact.phone`, e.target.value)}
                            placeholder="Phone number"
                          />
                          <Input
                            label="Email"
                            type="email"
                            value={currentLangContent.contact?.email || ''}
                            onChange={(e) => updateFormData(`languages.${activeLanguage}.contact.email`, e.target.value)}
                            placeholder="Email address"
                          />
                          <Textarea
                            label="Address"
                            value={currentLangContent.contact?.address || ''}
                            onChange={(e) => updateFormData(`languages.${activeLanguage}.contact.address`, e.target.value)}
                            placeholder="Business address"
                            rows={3}
                          />
                          <div className="grid grid-cols-2 gap-4">
                            <Input
                              label="Latitude"
                              type="number"
                              step="0.000001"
                              value={currentLangContent.contact?.map?.lat || 47.921944}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.contact.map.lat`, parseFloat(e.target.value))}
                              placeholder="47.921944"
                            />
                            <Input
                              label="Longitude"
                              type="number"
                              step="0.000001"
                              value={currentLangContent.contact?.map?.lng || 106.915278}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.contact.map.lng`, parseFloat(e.target.value))}
                              placeholder="106.915278"
                            />
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Business Hours</h3>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <Input
                              label="Weekday Start Time"
                              type="time"
                              value={currentLangContent.contact?.hours?.weekdayStart || '09:00'}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.contact.hours.weekdayStart`, e.target.value)}
                            />
                            <Input
                              label="Weekday End Time"
                              type="time"
                              value={currentLangContent.contact?.hours?.weekdayEnd || '18:00'}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.contact.hours.weekdayEnd`, e.target.value)}
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <Input
                              label="Saturday Start Time"
                              type="time"
                              value={currentLangContent.contact?.hours?.saturdayStart || '10:00'}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.contact.hours.saturdayStart`, e.target.value)}
                            />
                            <Input
                              label="Saturday End Time"
                              type="time"
                              value={currentLangContent.contact?.hours?.saturdayEnd || '16:00'}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.contact.hours.saturdayEnd`, e.target.value)}
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <Input
                              label="Sunday Start Time"
                              type="time"
                              value={currentLangContent.contact?.hours?.sundayStart || ''}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.contact.hours.sundayStart`, e.target.value)}
                            />
                            <Input
                              label="Sunday End Time"
                              type="time"
                              value={currentLangContent.contact?.hours?.sundayEnd || ''}
                              onChange={(e) => updateFormData(`languages.${activeLanguage}.contact.hours.sundayEnd`, e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}