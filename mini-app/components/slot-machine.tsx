'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Share } from '@/components/share';
import { url } from '@/lib/metadata';

const fruits = ['apple', 'banana', 'cherry', 'lemon'];
const fruitImages = {
  apple: '/apple.png',
  banana: '/banana.png',
  cherry: '/cherry.png',
  lemon: '/lemon.png',
};

export default function SlotMachine() {
  const [grid, setGrid] = useState<string[][]>(Array.from({ length: 3 }, () => Array(3).fill('apple')));
  const [spinning, setSpinning] = useState(false);
  const [win, setWin] = useState<string | null>(null);

  const randomFruit = () => fruits[Math.floor(Math.random() * fruits.length)];

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setWin(null);
    const interval = setInterval(() => {
      setGrid(prev => {
        const newGrid = prev.map(row => [...row]);
        // shift rows down
        for (let col = 0; col < 3; col++) {
          for (let row = 2; row > 0; row--) {
            newGrid[row][col] = newGrid[row - 1][col];
          }
          newGrid[0][col] = randomFruit();
        }
        return newGrid;
      });
    }, 100);
    setTimeout(() => {
      clearInterval(interval);
      setSpinning(false);
      // check win
      const checkWin = () => {
        // rows
        for (let r = 0; r < 3; r++) {
          if (grid[r][0] === grid[r][1] && grid[r][1] === grid[r][2]) return grid[r][0];
        }
        // columns
        for (let c = 0; c < 3; c++) {
          if (grid[0][c] === grid[1][c] && grid[1][c] === grid[2][c]) return grid[0][c];
        }
        return null;
      };
      const winner = checkWin();
      if (winner) setWin(`You won with ${winner}!`);
    }, 2000);
  };

  // Render win condition directly
  const winMessage = win ? (
    <div className="mt-4 text-xl font-semibold text-green-600">
      {win}
      <Share text={`${win} ${url}`} className="ml-2" />
    </div>
  ) : null;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="grid grid-cols-3 gap-2">
        {grid.flatMap((row, r) =>
          row.map((fruit, c) => (
            <img
              key={`${r}-${c}`}
              src={fruitImages[fruit]}
              alt={fruit}
              className="w-20 h-20 object-contain"
            />
          ))
        )}
      </div>
      <Button onClick={spin} disabled={spinning} variant="outline">
        {spinning ? 'Spinning...' : 'Spin'}
      </Button>
      {winMessage}
    </div>
  );
}
