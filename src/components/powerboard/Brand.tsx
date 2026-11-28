import { Eyebrow, Section, Wordmark } from "./shared";

export function Brand() {
  return (
    <Section id="brand" tone="c">
      <div className="px-6 text-center md:px-14">
        <Eyebrow>BRAND</Eyebrow>
        <Wordmark className="mt-4 block text-xl text-acc-deep" />
        <h2 className="mt-3 font-serif text-[22px] font-bold leading-[1.4] text-acc md:text-[36px]">에너지를 데이터로, 관리를 성과로.</h2>
        <div className="mx-auto mt-6 max-w-[36em] space-y-2 text-left text-base text-ink-2 md:text-[20px]">
          <p>에너지 복지에서 탄소중립까지, 주식회사 에너인프라.</p>
          <p>우리집의 작은 절약이 모두의 따뜻한 미래로.</p>
          <p>가정에서 학교까지, 함께 만들어가는 탄소중립.</p>
          <p>사람을 생각하는 기술, 미래를 생각하는 에너지.</p>
        </div>
        <p className="mt-10 text-base text-ink-3">주식회사 에너인프라 · SEE IT. SAVE IT.</p>
      </div>
    </Section>
  );
}
