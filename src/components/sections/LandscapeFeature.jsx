import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function LandscapeFeature() {
  return (
    <section className="relative flex min-h-[660px] items-center overflow-hidden bg-[#31342d] px-[22px] py-[68px] text-[#f5f0e5] mobile:min-h-[clamp(620px,72vw,890px)] mobile:px-6 mobile:py-[68px] tablet:min-h-[clamp(620px,72vw,890px)] tablet:px-[clamp(24px,9.2vw,148px)] tablet:py-[clamp(60px,8vw,120px)]">
      <Photo
        image={photos.mountain}
        className="absolute inset-0 h-full w-full object-cover object-[center_54%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,12,10,0.68),rgba(9,12,10,0.12)_78%),linear-gradient(0deg,rgba(9,12,10,0.38),transparent_44%)]" />
      <div className="absolute left-[22px] right-[22px] top-[23px] flex justify-between gap-5 font-mono text-[7px] tracking-[0.1em] text-[rgba(245,240,229,0.7)] mobile:left-6 mobile:right-6 mobile:text-[8px] tablet:left-[clamp(24px,9.2vw,148px)] tablet:right-[clamp(24px,9.2vw,148px)] tablet:top-[29px]">
        <span>04 / 08 — BEYOND THE BUILT</span>
        <span>LANDSCAPE STUDY</span>
      </div>
      <Reveal className="relative z-[1] max-w-[650px] pt-[35px]">
        <p className="flex items-center gap-3 font-mono text-[9px] leading-[1.55] tracking-[0.13em] text-[rgba(244,239,226,0.65)]">
          <span className="inline-block h-px w-[25px] bg-current" />
          FIND ANOTHER PERSPECTIVE
        </p>
        <h2 className="mt-[31px] font-display text-[clamp(62px,14vw,88px)] font-medium leading-[0.9] tracking-[-0.095em] text-[#f4f0e6] mobile:text-[clamp(68px,12vw,100px)] tablet:text-[clamp(64px,8.6vw,126px)]">
          The world is
          <br />
          wider than
          <br />
          <em className="font-serif font-normal text-[#d2bd96]">the frame.</em>
        </h2>
        <p className="mt-[26px] max-w-[330px] text-[12px] leading-[1.9] text-[rgba(245,240,229,0.78)]">
          Step back. Look out. Let the horizon remind you that there is
          always another way to see.
        </p>
      </Reveal>
      <div className="absolute bottom-[21px] left-[22px] right-[22px] flex justify-between gap-5 font-mono text-[7px] tracking-[0.1em] text-[rgba(245,240,229,0.7)] mobile:left-6 mobile:right-6 mobile:text-[8px] tablet:bottom-7 tablet:left-[clamp(24px,9.2vw,148px)] tablet:right-[clamp(24px,9.2vw,148px)]">
        <span>THE SPACE BETWEEN HERE AND THERE</span>
        <span>SCROLL / 05</span>
      </div>
    </section>
  );
}

export default LandscapeFeature;
