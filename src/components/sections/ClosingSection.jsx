import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function ClosingSection() {
  return (
    <section className="grid grid-cols-1 items-center gap-[34px] bg-paper px-[22px] py-[76px] transition-colors duration-[360ms] mobile:gap-[42px] mobile:px-[clamp(24px,9.2vw,148px)] mobile:py-[clamp(82px,9vw,138px)] tablet:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] tablet:gap-[clamp(42px,8vw,115px)]">
      <div className="relative h-[420px] overflow-hidden bg-paper-deep mobile:h-[clamp(380px,80vw,580px)] tablet:h-[clamp(400px,48vw,620px)]">
        <Photo image={photos.gallery} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,9,8,0.42),transparent_50%)]" />
        <div className="absolute bottom-[19px] left-[19px] right-[19px] flex justify-between font-mono text-[8px] tracking-[0.1em] text-[rgba(250,247,237,0.8)]">
          <span>06 / 08</span>
          <span>THE OPEN ARCHIVE</span>
        </div>
      </div>
      <Reveal className="max-w-[600px] tablet:max-w-[520px]">
        <p className="flex items-center gap-3 font-mono text-[9px] leading-[1.55] tracking-[0.13em] text-ink-muted">
          <span className="inline-block h-px w-[25px] bg-current" />
          THERE IS ALWAYS MORE
        </p>
        <h2 className="mt-[27px] font-display text-[clamp(62px,14vw,88px)] font-medium leading-[0.93] tracking-[-0.09em] text-ink mobile:text-[clamp(62px,7.8vw,110px)]">
          More to
          <br />
          <em className="font-serif font-normal text-accent">discover.</em>
        </h2>
        <p className="mt-6 max-w-[350px] text-[13px] leading-[1.9] text-ink-soft">
          Take a moment. Follow the details. Let the ordinary become
          something worth remembering.
        </p>
        <a
          className="mt-[30px] inline-flex min-h-[49px] items-center justify-center gap-[22px] rounded-[3px] bg-[#272723] px-[18px] text-[11px] font-semibold text-[#f1efe8] transition-[transform,background-color,color] duration-[220ms] hover:-translate-y-[3px] hover:bg-[#45443d] dark:bg-[#c9b58f] dark:text-[#11130f] dark:hover:bg-[#dfcba5] dark:hover:text-[#080a07]"
          href="#top"
        >
          Return to the beginning
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
            <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </Reveal>
    </section>
  );
}

export default ClosingSection;
