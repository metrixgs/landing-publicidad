import React from 'react';
import { FACTORS } from '../../data/mockData';

export const FactorsSection: React.FC = () => {
  return (
    <section
      id="como-se-calcula"
      className="mx-auto max-w-[1160px] scroll-mt-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="border-t border-[#E1E5DD] py-12 md:py-14">
        <p className="eyebrow-label">02 / CÓMO SE CALCULA</p>
        <h2 className="mt-2.5 text-[30px] font-extrabold tracking-[-0.025em] text-[#0C130C] sm:text-[36px]">
          Tres señales, un índice.
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {FACTORS.map((factor) => (
            <article
              key={factor.code}
              className="rounded-[16px] border border-[#E1E5DD] bg-white p-6 transition-colors hover:border-[#CFD6C8]"
            >
              <p className="eyebrow-label text-[10.5px]">{factor.code}</p>
              <h3 className="mt-2 text-[18px] font-extrabold tracking-[-0.015em] text-[#0C130C]">
                {factor.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.5] text-[#5A6257]">
                {factor.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
