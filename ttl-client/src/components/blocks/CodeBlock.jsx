import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

export const CodeBlock = ({ code, language }) => (
  <div className="my-6 rounded-lg overflow-hidden shadow-lg">
    <div className="bg-gray-800 px-4 py-2 text-xs text-gray-400 uppercase font-mono">
      {language || 'code'}
    </div>
    <SyntaxHighlighter language={language || 'javascript'} style={atomDark}>
      {code}
    </SyntaxHighlighter>
  </div>
);