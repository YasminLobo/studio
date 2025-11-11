"use client";

import React, { useEffect, useState } from 'react';

const codeSnippets = [
  "import { React } from 'react';",
  "const App = () => {",
  "  return <h1>Hello, SENAIFLIX!</h1>;",
  "};",
  "function factorial(n) {",
  "  return n > 1 ? n * factorial(n - 1) : 1;",
  "}",
  "class User { constructor(name) { this.name = name; } }",
  "const user = new User('Dev');",
  "fetch('https://api.example.com/data')",
  "  .then(res => res.json())",
  "  .then(console.log);",
  "const sum = (a, b) => a + b;",
  "useEffect(() => { /* ... */ }, []);",
  "<div><span></span></div>",
  "const [count, setCount] = useState(0);",
  "button.addEventListener('click', () => {});",
];

export function CodeEffect() {
  const [lines, setLines] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const generateLines = () => {
      const newLines = Array.from({ length: 30 }).map((_, i) => {
        const snippet = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        const style: React.CSSProperties = {
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 10}s`,
          animationDuration: `${5 + Math.random() * 5}s`,
          transform: `scale(${0.5 + Math.random() * 0.5})`
        };
        return <span key={i} style={style}>{snippet}</span>;
      });
      setLines(newLines);
    };

    generateLines();
    const interval = setInterval(generateLines, 10000); // Regenerate lines every 10 seconds

    return () => clearInterval(interval);
  }, []);

  return <div className="code-effect">{lines}</div>;
}
