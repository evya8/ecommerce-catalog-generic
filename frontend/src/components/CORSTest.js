import React, { useState } from 'react';
import axios from 'axios';

const CORSTest = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const testEndpoint = async (url, description) => {
    setLoading(true);
    try {
      const response = await axios.get(url);
      setResults(prev => [...prev, {
        url,
        description,
        status: 'SUCCESS',
        data: response.data,
        error: null
      }]);
    } catch (error) {
      setResults(prev => [...prev, {
        url,
        description,
        status: 'ERROR',
        data: null,
        error: error.message
      }]);
    }
    setLoading(false);
  };

  const runTests = async () => {
    setResults([]);
    
    const tests = [
      { url: 'http://localhost:8000/api/test-cors/', description: 'Test CORS endpoint' },
      { url: 'http://localhost:8000/api/simple-test/', description: 'Simple test endpoint' },
      { url: 'http://localhost:8000/api/products/categories/', description: 'Categories API' },
      { url: 'http://localhost:8000/api/products/products/', description: 'Products API' },
    ];

    for (const test of tests) {
      await testEndpoint(test.url, test.description);
      await new Promise(resolve => setTimeout(resolve, 500)); // Small delay between tests
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>🔍 CORS Debug Tool</h1>
      <p>This tool helps debug CORS issues between React frontend and Django backend.</p>
      
      <button 
        onClick={runTests} 
        disabled={loading}
        style={{
          padding: '10px 20px',
          backgroundColor: loading ? '#ccc' : '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: loading ? 'not-allowed' : 'pointer',
          marginBottom: '20px'
        }}
      >
        {loading ? 'Testing...' : 'Run CORS Tests'}
      </button>

      <div>
        <h2>Test Results:</h2>
        {results.length === 0 && <p>Click "Run CORS Tests" to start testing.</p>}
        
        {results.map((result, index) => (
          <div 
            key={index} 
            style={{
              border: '1px solid #ddd',
              borderRadius: '5px',
              padding: '15px',
              marginBottom: '10px',
              backgroundColor: result.status === 'SUCCESS' ? '#d4edda' : '#f8d7da'
            }}
          >
            <h3 style={{ margin: '0 0 10px 0' }}>
              {result.status === 'SUCCESS' ? '✅' : '❌'} {result.description}
            </h3>
            <p><strong>URL:</strong> {result.url}</p>
            <p><strong>Status:</strong> {result.status}</p>
            
            {result.error && (
              <div>
                <strong>Error:</strong>
                <pre style={{ backgroundColor: '#f8f9fa', padding: '10px', borderRadius: '3px' }}>
                  {result.error}
                </pre>
              </div>
            )}
            
            {result.data && (
              <div>
                <strong>Response Data:</strong>
                <pre style={{ backgroundColor: '#f8f9fa', padding: '10px', borderRadius: '3px' }}>
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
        <h3>🔧 Troubleshooting Steps:</h3>
        <ol>
          <li>Make sure Django server is running on port 8000</li>
          <li>Check that django-cors-headers is installed</li>
          <li>Verify CORS settings in Django settings.py</li>
          <li>Restart both Django and React servers</li>
          <li>Clear browser cache</li>
          <li>Check browser console for detailed error messages</li>
        </ol>
      </div>
    </div>
  );
};

export default CORSTest;
