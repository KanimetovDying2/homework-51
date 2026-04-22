import { useState } from 'react';
import './App.css';
import Ball from './Ball.tsx';

const App = () => {
  const [numbers, setNumbers] = useState<number[]>(
    [5, 11, 16, 23, 32]
  );
  
  const doRandomNum = () => {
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