import { useState } from 'react';
import { add } from './stringCalculator';

const App = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = () => {
    setError(null);
    try {
      const calculationResult = add(input);
      setResult(calculationResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setResult(null);
    }
  };

  return (
    <div 
      style={{ 
        padding: '20px', 
        backgroundColor: '#fff', 
        color: '#333',
        maxWidth: '600px',
        margin: '0 auto',
        fontFamily: 'Arial, sans-serif'
      }}
      role="main"
      aria-label="String Calculator"
    >
      <img
        src='https://images.unsplash.com/photo-1594352161389-11756265d1b5?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        width={600}
        height={400}
        alt="Mathematical background showing equations and calculations"
        style={{ maxWidth: '100%', height: 'auto' }}
      />

      <h1 style={{ fontSize: '24px', marginBottom: '10px' }}>String Calculator</h1>

      <label htmlFor="numbers-input" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
        Enter numbers separated by commas, new lines, or custom delimiters
      </label>

      <textarea
        id="numbers-input"
        style={{ 
          margin: '10px 0', 
          color: '#333',
          backgroundColor: '#fff',
          border: error ? '2px solid #d32f2f' : '1px solid #ccc',
          borderRadius: '4px',
          padding: '8px',
          width: '100%',
          minHeight: '100px',
          fontSize: '16px',
          resize: 'vertical'
        }}
        placeholder='Examples: 1,2,3 or 1\n2,3 or //;\n1;2'
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setError(null);
        }}
        aria-describedby="instructions error-message"
        aria-invalid={!!error}
      />

      <button
        onClick={handleCalculate}
        style={{
          padding: '12px 24px',
          backgroundColor: '#008cba',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          cursor: 'pointer',
          fontWeight: 'bold',
          marginBottom: '15px'
        }}
        aria-label="Calculate the sum of numbers"
      >
        Calculate
      </button>

      {result !== null && (
        <div 
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <p style={{ color: 'green', fontSize: '18px', fontWeight: 'bold', marginTop: '15px' }}>
            Result: {result}
          </p>
        </div>
      )}

      {error && (
        <div 
          id="error-message"
          role="alert"
          aria-live="assertive"
          style={{ 
            color: '#d32f2f',
            backgroundColor: '#ffebee',
            padding: '10px',
            borderRadius: '4px',
            marginTop: '10px',
            border: '1px solid #d32f2f'
          }}
        >
          <strong>Error:</strong> {error}
        </div>
      )}

      <section 
        id="instructions"
        style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}
        aria-labelledby="instructions-heading"
      >
        <h2 id="instructions-heading" style={{ marginBottom: '10px', fontSize: '16px' }}>Instructions:</h2>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          <li>Use commas, new lines, or custom delimiters to separate numbers</li>
          <li>For custom delimiters, use format: <code>//delimiter\nnumbers</code></li>
          <li>Example: <code>//;\n1;2;3</code> or <code>//|\n1|2|3</code></li>
          <li>Negative numbers will throw an error</li>
          <li>Numbers greater than 1000 are ignored</li>
          <li>Press Ctrl+Enter to calculate using keyboard</li>
        </ul>
      </section>
    </div>
  );
};

export default App;