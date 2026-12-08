import LeelyLogo from '../../assets/read_with_leely_logo.png';
import { DashboardRedirectButton } from '../export.js';
import { Reveal } from './homeShared.jsx';

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden text-black  bg-linear-to-b from-[#a3d2ff] via-[#c2e0ff] to-[#f9f6f0] px-2 py-5 sm:px-8 lg:px-12 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(#00000014 1px, transparent 1px), linear-gradient(90deg, #00000014 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <img src={LeelyLogo} alt="Leely" className="h-100 w-100 object-contain" />

        <h2 className="mt-8 font-serif text-[34px] leading-[1.04] tracking-[-1.2px] text-balance sm:text-[48px] lg:text-[60px] lg:tracking-[-2px]">
          Stop searching.
          <br />
          Start reading.
        </h2>

        <p className="mt-6 max-w-lg font-mono text-sm leading-6 text-black/65">
          Tell Leely what you want to learn and get a ranked, de-duplicated reading list in seconds.
        </p>

        <div className="mt-9">
          <DashboardRedirectButton />
        </div>
      </Reveal>
    </section>
  );
}

export default FinalCTA;
