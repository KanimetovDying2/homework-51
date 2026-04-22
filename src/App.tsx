import { useState } from 'react';
import './App.css';
import Ball from './Ball.tsx';

const App = () => {
  const [numbers, setNumbers] = useState<number[]>(
    [5, 11, 16, 23, 32]
  );

  const doRandomNum = () => {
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
    <main id='center'>
      <button className='counter' onClick={doRandomNum}>NEW RANDOM NUMBERS!</button>
      {numbers.map((num, index) => (
        <Ball number={num} key={index} />
      ))}
    </main>
  );
};

export default App;