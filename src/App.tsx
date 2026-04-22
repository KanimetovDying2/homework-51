import { useState } from 'react';
import './App.css';
import Ball from './Ball.tsx';

const App = () => {
  const [numbers, setNumbers] = useState<number[]>(
    [5, 11, 16, 23, 32]
  );

  const generateNumbers = () => {
    const arr: number[] = [];
    const min = 5;
    const max = 36;
    
    while (arr.length < 5) {
      const r = Math.floor(Math.random() * (max - min + 1)) + min;
      let found = false;

      for (let i = 0; i < arr.length; i++) {
        if (arr[i] === r) {
          found = true;
          break;
        }
      }

      if (!found) {
        arr.push(r);
      }
    }
    arr.sort((a, b) => a - b);
    setNumbers(arr);
  };

  return (
    <main className='center'>
      <button className='counter' onClick={generateNumbers}>New numbers</button>
      {numbers.map((num) => (
        <Ball number={num} key={num} />
      ))}
    </main>
  );
};

export default App;