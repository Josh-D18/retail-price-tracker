import Image from "next/image";
import { Button } from "./button";
import image from "/public/logo.png";

export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center w-full h-[500px] bg-[var(--color-brand-light)] dark:bg-background-dark bg-price-grid text-text-primary dark:text-text-primary">
      <div className="flex flex-col items-center">
        <Image src={image} alt="" width={250} height={250} loading={"lazy"} />
        <h2 className="font-medium tracking-normal leading-[var(--leading-snug)] text-[var(--color-text-primary)] text-xl">
          Track Prices. Save Money. Stay Ahead
        </h2>
        <p className="text-lg text-[var(--color-text-secondary)] mb-6 mt-1 font-normal">
          Monitor retail prices across top stores in real-time.
        </p>
      </div>
      <span className="mb-3 text-sm">
        <span className="font-semibold cursor-pointer">
          Sign in to your account,
        </span>{" "}
        to access more stores
      </span>
      <Button
        className="bg-[var(--color-brand-dark)] text-white px-6 py-3 rounded-[10px]  cursor-pointer hover:bg-[var(--color-background-dark)]"
        variant={"default"}
        size={"default"}
      >
        Start Tracking For Free
      </Button>
    </section>
  );
}
