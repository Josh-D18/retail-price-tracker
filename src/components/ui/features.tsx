import { FeatureList } from "./featureList";
import features from "@/app/data/features.json";
export function Features() {
  return (
    <section className="bg-[var(--color-background-light)] flex pt-7 pxç-5 flex-col lg:flex-row">
      <div className="flex-1">
        <h3 className="text-brand-dark text-sm font-medium leading-[var(--leading-relaxed)] tracking-wide mb-2">
          Features
        </h3>
        <p className="text-lg text-black w-full font-semibold">
          Stop guessing and start saving. Nora monitors your favorite products
          across dozens of stores, shows you price trends, and alerts you the
          second a deal appears—so you can shop smarter, faster, and stress-free
        </p>
      </div>

      <div className="flex-1 flex-wrap flex justify-center items-center lg:items-start">
        <FeatureList array={features} />
      </div>
    </section>
  );
}
