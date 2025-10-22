import React from 'react';
import { Toaster } from 'react-hot-toast';
import Calculator from './components/Calculator';

function App() {
  return (
    <div className="App">
      <Calculator />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#333',
            color: '#fff',
            borderRadius: '10px',
          },
          success: {
            iconTheme: {
              primary: '#51cf66',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ff6b6b',
              secondary: '#fff',
            },
          },
        }}
      />
    </div>
  );
}

export default App;