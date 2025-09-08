import React, { useState } from 'react';
import "./App.css";

const App = () => {
  const [length, setLength] = useState(8);
  const [includeUpperCase, setIncludeUpperCase] = useState(true);
  const [includeLowerCase, setIncludeLowerCase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let characters = '';
    if (includeUpperCase) characters += upper;
    if (includeLowerCase) characters += lower;
    if (includeNumbers) characters += numbers;
    if (includeSymbols) characters += symbols;

    if (!characters) {
      alert("Please select at least one character type.");
      return;
    }

    let generated = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      generated += characters[randomIndex];
    }

    setPassword(generated);
    setCopied(false); 
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
  };

  return (
    <div className="container">
      <h1>Password Generator</h1>

      <label>
        Length:
        <input
          type="number"
          value={length}
          min={4}
          max={32}
          onChange={(e) => setLength(Number(e.target.value))}
        />
      </label>

      <label>
        <input
          type="checkbox"
          checked={includeUpperCase}
          onChange={() => setIncludeUpperCase(!includeUpperCase)}
        />
        Uppercase Letters
      </label>

      <label>
        <input
          type="checkbox"
          checked={includeLowerCase}
          onChange={() => setIncludeLowerCase(!includeLowerCase)}
        />
        Lowercase Letters
      </label>

      <label>
        <input
          type="checkbox"
          checked={includeNumbers}
          onChange={() => setIncludeNumbers(!includeNumbers)}
        />
        Numbers
      </label>

      <label>
        <input
          type="checkbox"
          checked={includeSymbols}
          onChange={() => setIncludeSymbols(!includeSymbols)}
        />
        Special Characters
      </label>

      <button onClick={generatePassword}>Generate Password</button>

      {password && (
        <div className="result">
          <strong>Your Password:</strong>
          <p>{password}</p>
          <button onClick={copyToClipboard}>
            {copied ? "Copied!" : "Copy to Clipboard"}
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
