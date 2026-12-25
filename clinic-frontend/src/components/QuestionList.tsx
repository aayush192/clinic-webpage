import type { Question } from '../types/api'

interface QuestionListProps {
  questions: Question[]
}

export function QuestionList({ questions }: QuestionListProps) {
  return (
    <div>
      {questions.map(({ question, answer }) => (
        <details key={question} className="border-b border-pale-line">
          <summary className="py-4 font-semibold">{question}</summary>
          <p className="max-w-[66ch] pb-4">{answer}</p>
        </details>
      ))}
    </div>
  )
}
