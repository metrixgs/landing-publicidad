import React from 'react';
import type { MediaType } from '../../types/metrix';
import { MetrixLogo } from '../ui/MetrixLogo';
import { SegmentedToggle } from '../ui/SegmentedToggle';
import { Button } from '../ui/Button';

type NavbarMode = 'landing' | 'flow' | 'map';

interface NavbarProps {
  mode: NavbarMode;
  mediaType: MediaType;
  onMediaTypeChange: (mediaType: MediaType) => void;
  onLogoClick: () => void;
  onPrimaryAction?: () => void;
  onBack?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  mode,
  mediaType,
  onMediaTypeChange,
  onLogoClick,
  onPrimaryAction,
  onBack,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E3E7DF] bg-[#F2F4F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[60px] max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <MetrixLogo onClick={onLogoClick} />

        {mode === 'landing' && (
          <>
            <div className="flex items-center">
              <SegmentedToggle
                value={mediaType}
                onChange={onMediaTypeChange}
              />
            </div>
            <div className="hidden md:block">
              <Button variant="secondary" size="sm" onClick={onPrimaryAction}>
                Conocer la sección <span aria-hidden="true">↗</span>
              </Button>
            </div>
          </>
        )}

        {mode === 'flow' && (
          <Button variant="secondary" size="sm" onClick={onBack}>
            <span aria-hidden="true">←</span> Volver
          </Button>
        )}

        {mode === 'map' && (
          <>
            <span className="eyebrow-label hidden md:inline-block">
              ÍNDICE DE IMPACTO PUBLICITARIO / QRO.
            </span>
            <Button variant="secondary" size="sm" onClick={onLogoClick}>
              Volver al inicio
            </Button>
          </>
        )}
      </div>
    </header>
  );
};
