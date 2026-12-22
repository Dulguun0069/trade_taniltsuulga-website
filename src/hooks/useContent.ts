'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface ContentData {
  nav: {
    home: string;
    about: string;
    services: string;
    partners: string;
    news: string;
    contact: string;
  };
  sections?: {
    services?: { heading: string; description: string };
    partners?: { heading: string; description: string; items?: any[] };
    news?: { heading: string; description: string };
    contact?: { 
      heading: string; 
      description: string; 
      successMessage?: string;
      getInTouch?: string;
      email?: string;
      phone?: string;
      address?: string;
      workingHours?: string;
      fullName?: string;
      emailAddress?: string;
      phoneNumber?: string;
      message?: string;
      sendMessage?: string;
    };
  };
  hero: {
    title: string;
    subtitle: string;
    buttonText: string;
    image: string;
  };
  about: {
    title: string;
    description: string;
    image: string;
    highlights: string[];
  };
  services: Array<{
    id: number;
    title: string;
    description: string;
    icon: string;
  }>;
  partners: Array<{
    id: number;
    name: string;
    logo: string;
  }>;
  news: Array<{
    id: number;
    title: string;
    description: string;
    image: string;
    date: string;
  }>;
  contact: {
    email: string;
    phone: string;
    address: string;
    workingHours: string;
    map?: {
      lat: number;
      lng: number;
      zoom?: number;
    };
  };
  company: {
    name: string;
    tagline: string;
    phone: string;
    email: string;
    address: string;
  };
  admin: {
    login: {
      title: string;
      subtitle: string;
      username: string;
      password: string;
      submit: string;
      error: string;
      loading: string;
      defaultCredentials: string;
    };
    dashboard: {
      title: string;
      subtitle: string;
      language: string;
      save: string;
      saving: string;
      success: string;
      error: string;
      logout: string;
    };
    navigation: {
      hero: string;
      about: string;
      services: string;
      partners: string;
      news: string;
      contact: string;
    };
    sections: any;
    validation?: any;
  };
}

interface MultilingualContent {
  languages: {
    EN: ContentData;
    MN: ContentData;
  };
}

export function useContent() {
  const [content, setContent] = useState<MultilingualContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { language } = useLanguage();

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await fetch('/api/content');
      if (!response.ok) throw new Error('Failed to fetch content');
      const data = await response.json();
      setContent(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  const updateContent = async (newContent: MultilingualContent) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newContent)
      });
      
      if (!response.ok) throw new Error('Failed to update content');
      setContent(newContent);
      return { success: true };
    } catch (err) {
      return { success: false, error: err instanceof Error ? err.message : 'Update failed' };
    }
  };

  const getCurrentLanguageContent = (): ContentData | null => {
    if (!content) return null;
    return content.languages[language];
  };

  return { 
    content: getCurrentLanguageContent(), 
    fullContent: content,
    loading, 
    error, 
    updateContent, 
    refreshContent: fetchContent 
  };
}