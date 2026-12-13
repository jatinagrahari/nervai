import SectionHeading from "./SectionHeading";
import FaqItem from "./FaqItem";
import { FAQ_ITEMS } from "../../constant/faq.constant";

export default function Faq() {
  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-white/5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions and answers"
          text="Short answers to common questions."
        />

        <div className="mt-12 flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
