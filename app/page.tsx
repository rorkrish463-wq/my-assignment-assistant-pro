'use client';
import { useEffect, useState } from 'react';

type HistoryItem = {
  date: string;
  question: string;
  output: string;
};

export default function Home() {
  const [question, setQuestion] = useState('');
  const [instructions, setInstructions] = useState('');
  const [wordCount, setWordCount] = useState(1500);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('assignment-history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const saveHistory = (item: HistoryItem) => {
    const updated = [item, ...history].slice(0, 10);
    setHistory(updated);
    localStorage.setItem('assignment-history', JSON.stringify(updated));
  };

  const generate = async () => {
    setLoading(true);
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, instructions, wordCount }),
    });
    const data = await res.json();
    const result = data.output || 'No response';
    setOutput(result);
    saveHistory({
      date: new Date().toLocaleString(),
      question: question.slice(0, 100),
      output: result,
    });
    setLoading(false);
  };

  const downloadWord = async () => {
    const res = await fetch('/api/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: output }),
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Assignment.docx';
    a.click();
  };

  return (
    <div className="container">
      <h1>Assignment Assistant</h1>

      <label>Assignment Questions</label>
      <textarea rows={8} value={question} onChange={(e) => setQuestion(e.target.value)} />

      <label>Instructions / Rubric</label>
      <textarea rows={6} value={instructions} onChange={(e) => setInstructions(e.target.value)} />

      <label>Word Count</label>
      <input type="number" value={wordCount} onChange={(e) => setWordCount(Number(e.target.value))} />

      <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
        <button onClick={generate}>
          {loading ? 'Generating...' : 'Generate Assignment'}
        </button>
        {output && (
          <button onClick={downloadWord} style={{ background: '#16a34a' }}>
            Download Word File
          </button>
        )}
      </div>

      {output && <div className="output">{output}</div>}

      {history.length > 0 && (
        <div style={{ marginTop: 30 }}>
          <h2>Assignment History</h2>
          {history.map((item, index) => (
            <div
              key={index}
              style={{
                border: '1px solid #e5e7eb',
                padding: '12px',
                borderRadius: '8px',
                marginTop: '10px',
                background: '#f8fafc'
              }}
            >
              <strong>{item.date}</strong>
              <div>{item.question}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
