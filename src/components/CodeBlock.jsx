import { useState } from 'react';

// Minimal but effective syntax highlighter
function highlight(code) {
  const lines = code.split('\n');
  return lines.map((line, i) => (
    <div key={i} style={{ display: 'flex' }}>
      <span style={{ color: '#3d3d35', userSelect: 'none', minWidth: 28, textAlign: 'right', paddingRight: 16, fontSize: 11 }}>{i + 1}</span>
      <span>{tokenize(line)}</span>
    </div>
  ));
}

function tokenize(line) {
  if (line.trim().startsWith('//')) return <span className="hl-comment">{line}</span>;
  if (line.trim().startsWith('/*') || line.trim().startsWith('*')) return <span className="hl-comment">{line}</span>;
  if (line.includes('{/*')) return <span className="hl-comment">{line}</span>;

  const segments = [];
  const regex = /(\/\/.*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b(import|export|default|from|const|let|var|function|return|if|else|class|extends|new|this|typeof|async|await|true|false|null|undefined|of|in|for|while|switch|case|break)\b|useS(?:tate|Ref)|useE(?:ffect|rror)|useC(?:ontext|allback)|useM(?:emo|emo)|useR(?:educer|ef)|\b\d+\b|<\/?[A-Z][A-Za-z]*(?=[\s/>])|className|onClick|onChange|onSubmit|key|ref|style|value|name|type|href)/g;

  let last = 0;
  let m;
  while ((m = regex.exec(line)) !== null) {
    if (m.index > last) segments.push(<span className="hl-plain" key={last}>{line.slice(last, m.index)}</span>);
    const tok = m[0];
    let cls = 'hl-plain';
    if (tok.startsWith('//') || tok.startsWith('/*') || tok.startsWith('*')) cls = 'hl-comment';
    else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) cls = 'hl-string';
    else if (/^\d+$/.test(tok)) cls = 'hl-number';
    else if (['import','export','default','from','const','let','var','function','return','if','else','class','extends','new','this','typeof','async','await','true','false','null','undefined','of','in','for','while','switch','case','break'].includes(tok)) cls = 'hl-keyword';
    else if (/^use[A-Z]/.test(tok)) cls = 'hl-hook';
    else if (/^<\/?[A-Z]/.test(tok)) cls = 'hl-tag';
    else if (['className','onClick','onChange','onSubmit','key','ref','style','value','name','type','href'].includes(tok)) cls = 'hl-attr';
    segments.push(<span className={cls} key={m.index}>{tok}</span>);
    last = m.index + tok.length;
  }
  if (last < line.length) segments.push(<span className="hl-plain" key={`e${last}`}>{line.slice(last)}</span>);
  return segments.length ? segments : <span className="hl-plain">{line}</span>;
}

export default function CodeBlock({ code, title = 'JSX', maxHeight }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="code-block">
      <div className="code-block-header">
        <div className="code-dots">
          <span style={{ background: '#ff5f56' }} />
          <span style={{ background: '#ffbd2e' }} />
          <span style={{ background: '#27c93f' }} />
        </div>
        <span className="code-lang">{title}</span>
        <button className={`code-copy ${copied ? 'copied' : ''}`} onClick={copy}>
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <div className="code-body" style={{ maxHeight, overflowY: maxHeight ? 'auto' : 'visible' }}>
        {highlight(code)}
      </div>
    </div>
  );
}
