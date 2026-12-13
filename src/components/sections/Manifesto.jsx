import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function Manifesto() {
  return (
    <section className="bg-[#20231d] px-[22px] py-6 text-[#eeeae0] [background-image:radial-gradient(ellipse_at_74%_50%,rgba(121,103,71,0.09),transparent_38%)] dark:bg-[#090b08] mobile:px-[clamp(24px,9.2vw,148px)] mobile:py-[29px]">
      <div className="flex justify-between gap-5 font-mono text-[8px] tracking-[0.11em] text-[rgba(238,234,224,0.58)]">
        <span>05 / 08 — THE APPROACH</span>
        <span>LESS NOISE. MORE NOTICE.</span>
      </div>
      <div className="grid grid-cols-1 items-center gap-9 py-[72px] mobile:gap-9 mobile:py-[72px] tablet:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] tablet:gap-[clamp(38px,7vw,100px)] tablet:py-[clamp(72px,8vw,116px)]">
        <div className="max-w-[750px]">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-[9px] leading-[1.55] tracking-[0.13em] text-[rgba(244,239,226,0.65)]">
              <span className="inline-block h-px w-[25px] bg-current" />
              A QUIETER INTERACTION
            </p>
            <h2 className="mt-[31px] font-display text-[clamp(58px,13vw,82px)] font-medium leading-[0.94] tracking-[-0.09em] text-[#eeeae0] tablet:text-[clamp(60px,7.4vw,108px)]">
              Focus is not
              <br />
              a filter. It is a
              <br />
              <em className="font-serif font-normal text-[#c9b18a]">feeling.</em>
            </h2>
            <p className="mt-[27px] max-w-[370px] text-[12px] leading-[1.95] text-[rgba(238,234,224,0.67)]">
              Designed to invite exploration, not demand attention. The
              motion is soft, the edges are generous, and the content is
              always there.
            </p>
          </Reveal>
        </div>
        <Reveal className="relative min-w-0" delay={0.12}>
          <Photo
            image={photos.mist}
            className="block h-[390px] w-full object-cover saturate-[0.8] mobile:h-[clamp(340px,70vw,520px)] tablet:h-[clamp(350px,40vw,540px)]"
          />
          <span className="mt-3 block font-mono text-[8px] tracking-[0.1em] text-[rgba(238,234,224,0.55)]">
            A MOMENT BETWEEN LIGHT AND LAND
          </span>
        </Reveal>
      </div>
      <div className="border-t border-[rgba(238,234,224,0.16)] pt-4 font-mono text-[8px] tracking-[0.11em] text-[rgba(238,234,224,0.58)]">
        <div className="flex justify-between gap-4">
          <span>BUILT FOR THE CURIOUS</span>
          <span>LOOK AGAIN / LOOK CLOSER</span>
        </div>
      </div>
    </section>
  );
}

export default Manifesto;
