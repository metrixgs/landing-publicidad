import React from 'react';
import type { MediaType } from '../../types/metrix';

interface SegmentedToggleProps {
  value: MediaType;
  onChange: (value: MediaType) => void;
}

export const SegmentedToggle: React.FC<SegmentedToggleProps> = ({
  value,
  onChange,
}) => {
  return (
    <div
      role="tablist"
      aria-label="Tipo de publicidad exterior"
      className="inline-flex items-center rounded-full bg-[#E6EAE1] p-[3px]"
    >
      {(['lonas', 'bardas'] as const).map((option) => {
        const active = value === option;
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option)}
            className={[
              'rounded-full px-4 py-1.5 text-[12px] font-semibold capitalize transition-all duration-150',
              active
                ? 'bg-[#0C130C] text-white shadow-xs'
                : 'text-[#495247] hover:text-[#0C130C]',
            ].join(' ')}
          >
            {option === 'lonas' ? 'Lonas' : 'Bardas'}
          </button>
        );
      })}
    </div>
  );
};
