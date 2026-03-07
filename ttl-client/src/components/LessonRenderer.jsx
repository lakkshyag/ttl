import { CodeBlock } from './blocks/CodeBlock';
import { MCQBlock } from './blocks/MCQBlock';

const VideoBlock = ({ url }) => (
  <div className="my-6 aspect-video bg-gray-900 rounded-xl flex items-center justify-center text-white italic p-4 text-center">
    Video Reference Placeholder: {url}
  </div>
);

export default function LessonRenderer({ content }) {
  if (!content || !Array.isArray(content)) return null;

  return (
    <div className="space-y-6">
      {content.map((block, index) => {
        switch (block.type) {
          case 'heading':
            return <h2 key={index} className="text-2xl font-black text-gray-900 dark:text-gray-200 mt-8 mb-4">{block.text}</h2>;
          case 'paragraph':
            return <p key={index} className="text-lg text-gray-600 dark:text-gray-300 dark:text-gray-300 leading-relaxed">{block.text}</p>;
          case 'code':
            return <CodeBlock key={index} text={block.text} language={block.language} />;
          case 'video':
            return <VideoBlock key={index} url={block.url} />;
          case 'mcq':
            return <MCQBlock key={index} {...block} />;
          default:
            return null;
        }
      })}
    </div>
  );
}