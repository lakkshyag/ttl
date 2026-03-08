import { CodeBlock } from './blocks/CodeBlock';
import { MCQBlock } from './blocks/MCQBlock';
import { VideoBlock } from './blocks/VideoBlock';

export default function LessonRenderer({ content }) {
  if (!content || !Array.isArray(content)) return null;

  return (
    <div className="space-y-6">
      {content.map((block, index) => {
        switch (block.type) {
          case 'heading':
            return <h2 key={index} className="text-2xl font-black text-gray-900 dark:text-gray-200 mt-8 mb-4">{block.text}</h2>;
          case 'paragraph':
            return <p key={index} className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{block.text}</p>;
          case 'code':
            return <CodeBlock key={index} language={block.language} code={block.code} />;
          case 'video': {
            console.log("found video");
            return <VideoBlock key={index} query={block.query} />;
          }
          case 'mcq':
            return (
              <MCQBlock 
                key={index} 
                question={block.question} 
                options={block.options} 
                answer={block.answer} 
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}