import SectionHeading from "./SectionHeading";
import FeatureCard from "./FeatureCard";
import { FEATURE_ITEMS } from "../../constant/feature.constant";

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-t border-white/5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need, nothing you don't"
          text="A simple set of tools to keep your AI chats focused."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_ITEMS.map((item) => (
            <FeatureCard
              text={item.text}
              icon={<path d={item.iconPath} />}
              title={item.title}
              key={item.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
