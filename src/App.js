import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(2);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);

  useEffect(() => {
    if (count < min) setCount(min);
    if (count > max) setCount(max);
  }, [min, max, count]);

  
  const incrementar = () => {
    
    setCount(prev => Math.min(prev + step, max));
  };

  const decrementar = () => {
    
    setCount(prev => Math.max(prev - step, min));
  };

  const resetar = () => {
    
    setCount(min > 0 ? min : 0);
  };

  
  return (
    <div className="App" style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Contador: {count}</h1>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={decrementar} style={{ margin: '5px' }}>-{step}</button>
        <button onClick={resetar} style={{ margin: '5px' }}>Resetar</button>
        <button onClick={incrementar} style={{ margin: '5px' }}>+{step}</button>
      </div>

      <hr />
    </div>
  );
}

export default App;