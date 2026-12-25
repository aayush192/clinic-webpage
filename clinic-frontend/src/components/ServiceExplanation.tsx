import type { ServiceDetail } from '../types/api'
import { AccentBar } from './AccentBar'
import { Band } from './Band'
import { BulletList } from './BulletList'

interface ServiceExplanationProps {
  service: ServiceDetail
}

export function ServiceExplanation({ service }: ServiceExplanationProps) {
  return (
    <>
      <Band className="grid items-start gap-8 md:grid-cols-2 md:gap-16">
        <div>
          <h2>What it is</h2>
          <AccentBar />
          {service.what.map((paragraph) => (
            <p key={paragraph} className="mb-4">
              {paragraph}
            </p>
          ))}
          <h3 className="mt-7 mb-2">Who it is for</h3>
          <p>{service.who}</p>
        </div>
        <div className="bg-pale p-6 md:p-10">
          <h2 className="text-[32px]">Why it is needed</h2>
          <BulletList items={service.why} />
        </div>
      </Band>
      <Band tone="dark">
        <h2>What happens, step by step</h2>
        <ol className="mt-9 grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-x-8 gap-y-9">
          {service.steps.map((step, index) => (
            <li key={step.title} className="border-t border-white/25 pt-4">
              <span
                className="mb-3 block font-serif text-[34px] leading-none text-teal"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <h3 className="mb-1.5">{step.title}</h3>
              <p className="text-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </Band>
      <Band className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2>Before you come</h2>
          <BulletList items={service.before} />
        </div>
        <div>
          <h2>After your visit</h2>
          <BulletList items={service.after} />
        </div>
      </Band>
    </>
  )
}
