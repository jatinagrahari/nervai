import SectionHeading from "./SectionHeading";
import StepCard from "./StepCard";
import { STEP_ITEMS } from "../../constant/step.constant";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-t border-white/5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="How it works"
          title="Three simple steps"
          text="No prompt tricks to learn. Pick your rules and start chatting."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {STEP_ITEMS.map((item) => (
            <StepCard
              icon={<path d={item.iconPath} />}
              text={item.text}
              title={item.title}
              step={item.step}
              key={item.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
