'use client';

import { useEffect, useState } from 'react';

export default function TestAuth() {
  const [token, setToken] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<string>('');

  useEffect(() => {
    const storedToken = localStorage.getItem('adminToken');
    setToken(storedToken);
  }, []);

  const testToken = async () => {
    if (!token) {
      setTestResult('No token found');
      return;
    }

    try {
      console.log('Testing token validation...');
      console.log('Token:', token.substring(0, 20) + '...');

      const response = await fetch('/api/verify-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Token test response status:', response.status);
      const data = await response.json();
      console.log('Token test response:', data);

      if (response.ok) {
        setTestResult(`Token is valid: ${JSON.stringify(data)}`);
      } else {
        setTestResult(`Token test failed: ${data.error}`);
      }
    } catch (error) {
      console.error('Token test error:', error);
      setTestResult(`Token test error: ${error}`);
    }
  };

  const testUpload = async () => {
    if (!token) {
      setTestResult('No token found');
      return;
    }

    try {
      // Create a simple test file
      const testFile = new File(['test content'], 'test.txt', { type: 'text/plain' });
      const formData = new FormData();
      formData.append('file', testFile);

      console.log('Testing upload with token...');
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      console.log('Upload test response status:', response.status);
      const data = await response.json();
      console.log('Upload test response:', data);

      if (response.ok) {
        setTestResult(`Upload test successful: ${JSON.stringify(data)}`);
      } else {
        setTestResult(`Upload test failed: ${data.error}`);
      }
    } catch (error) {
      console.error('Upload test error:', error);
      setTestResult(`Upload test error: ${error}`);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Auth Test Page</h1>
      
      <div className="mb-4">
        <p className="mb-2">Token status: {token ? 'Found' : 'Not found'}</p>
        {token && (
          <p className="text-sm text-gray-600 mb-4">
            Token preview: {token.substring(0, 30)}...
          </p>
        )}
      </div>

      <div className="space-x-4 mb-4">
        <button
          onClick={testToken}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Test Token Validation
        </button>
        
        <button
          onClick={testUpload}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Test Upload
        </button>
      </div>

      {testResult && (
        <div className="mt-4 p-4 bg-gray-100 rounded">
          <h3 className="font-semibold mb-2">Test Result:</h3>
          <pre className="text-sm whitespace-pre-wrap">{testResult}</pre>
        </div>
      )}
    </div>
  );
}