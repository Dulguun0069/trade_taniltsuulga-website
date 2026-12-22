import { useState, useCallback, useRef, useEffect } from 'react';

// Custom hook for optimized admin form handling
export function useAdminForm(initialData: any, onSave: (data: any) => Promise<any>, autoSaveDelay = 2000) {
  const [formData, setFormData] = useState<any>(initialData);
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const autoSaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const previousDataRef = useRef<any>(null);

  // Update form data when initial data changes
  useEffect(() => {
    if (initialData && JSON.stringify(initialData) !== JSON.stringify(previousDataRef.current)) {
      setFormData(initialData);
      previousDataRef.current = initialData;
    }
  }, [initialData]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, []);

  // Debounced auto-save function
  const debouncedAutoSave = useCallback(async (data: any) => {
    if (autoSaveTimeoutRef.current) {
      clearTimeout(autoSaveTimeoutRef.current);
    }

    autoSaveTimeoutRef.current = setTimeout(async () => {
      if (!data || JSON.stringify(data) === JSON.stringify(previousDataRef.current)) {
        return;
      }

      setIsAutoSaving(true);
      try {
        const result = await onSave(data);
        if (result.success) {
          setSaveStatus({ type: 'success', message: 'Auto-saved successfully!' });
          previousDataRef.current = data;
        } else {
          setSaveStatus({ type: 'error', message: result.error || 'Auto-save failed' });
        }
      } catch (error) {
        console.error('Auto-save failed:', error);
        setSaveStatus({ type: 'error', message: 'Auto-save failed' });
      } finally {
        setIsAutoSaving(false);
        setTimeout(() => setSaveStatus(null), 2000);
      }
    }, autoSaveDelay);
  }, [onSave, autoSaveDelay]);

  // Optimized form data update function
  const updateFormData = useCallback((path: string, value: any) => {
    setFormData((prev: any) => {
      if (!prev) return prev;

      // Create a deep copy to avoid mutations
      const newData = JSON.parse(JSON.stringify(prev));
      const keys = path.split('.');
      let current: any = newData;

      // Navigate to the parent object, creating missing objects along the way
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) {
          current[keys[i]] = {};
        }
        current = current[keys[i]];
      }

      // Set the final value
      current[keys[keys.length - 1]] = value;

      // Trigger auto-save
      debouncedAutoSave(newData);

      return newData;
    });
  }, [debouncedAutoSave]);

  // Manual save function
  const handleManualSave = useCallback(async () => {
    if (!formData) return;

    // Cancel any pending auto-save
    if (autoSaveTimeoutRef.current) {
      clearTimeout(autoSaveTimeoutRef.current);
    }

    try {
      const result = await onSave(formData);
      if (result.success) {
        setSaveStatus({ type: 'success', message: 'Saved successfully!' });
        previousDataRef.current = formData;
      } else {
        setSaveStatus({ type: 'error', message: result.error || 'Save failed' });
      }
    } catch (error) {
      console.error('Manual save failed:', error);
      setSaveStatus({ type: 'error', message: 'Save failed' });
    }

    setTimeout(() => setSaveStatus(null), 5000);
  }, [formData, onSave]);

  return {
    formData,
    updateFormData,
    handleManualSave,
    isAutoSaving,
    saveStatus,
  };
}

// Optimized input component with immediate updates
export function useOptimizedInput(initialValue: string, onChange: (value: string) => void) {
  const [localValue, setLocalValue] = useState(initialValue);
  const onChangeRef = useRef(onChange);

  // Update ref when onChange changes
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  // Update local value when prop changes
  useEffect(() => {
    setLocalValue(initialValue);
  }, [initialValue]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    onChangeRef.current(newValue);
  }, []);

  return {
    value: localValue,
    onChange: handleChange,
  };
}