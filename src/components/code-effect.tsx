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
  "const { data } = useQuery('todos');",
  "type User = { id: string; name: string };",
  "interface IComponentProps {}",
  "z.object({ email: z.string().email() })",
];

const NUM_COLUMNS = 30;

export function CodeEffect() {
  const [lines, setLines] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const generateLines = () => {
      const newLines = Array.from({ length: NUM_COLUMNS }).map((_, i) => {
        const snippet = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        const style: React.CSSProperties = {
          left: `${(i / NUM_COLUMNS) * 100}%`,
          animationDelay: `${Math.random() * 15}s`,
          animationDuration: `${7 + Math.random() * 8}s`,
        };
        return <span key={i} style={style}>{snippet}</span>;
      });
      setLines(newLines);
    };

    generateLines();
    // No need for an interval if the animation is infinite
  }, []);

  return <div className="code-effect">{lines}</div>;
}
