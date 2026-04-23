import { useState } from 'react';
import './App.css';
import Ball from './Ball';

const App = () => {
  const [numbers, setNumbers] = useState<number[]>([5, 11, 16, 23, 32]);
    
  const generateNumbers = () => {
    const uniqueNumbers = new Set<number>();
    const min = 5;
    const max = 36;
    
    while (uniqueNumbers.size < 5) {
      const r = Math.floor(Math.random() * (max - min + 1)) + min;
      uniqueNumbers.add(r);
    }
    
    setNumbers(Array.from(uniqueNumbers).sort((a, b) => a - b));
  };

  return (
    <main className='center'>
      <button className='counter' onClick={generateNumbers}>
        New numbers
      </button>
      {numbers.map((num) => (
        <Ball number={num} key={num} />
      ))}
    </main>
  );
};

export default App;