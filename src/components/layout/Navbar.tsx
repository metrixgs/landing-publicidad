import React from 'react';
import { MetrixLogo } from '../ui/MetrixLogo';
import { Button } from '../ui/Button';

type NavbarMode = 'landing' | 'flow' | 'map';

interface NavbarProps {
  mode: NavbarMode;
  onLogoClick: () => void;
  onPrimaryAction?: () => void;
  onBack?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  mode,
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
            <nav
              aria-label="Secciones de la página"
              className="hidden items-center gap-6 text-[13px] font-semibold text-[#485343] md:flex"
            >
              <a
                href="#formatos"
                className="transition-colors hover:text-[#0C130C]"
              >
                Lonas y Bardas
              </a>
              <a
                href="#como-se-calcula"
                className="transition-colors hover:text-[#0C130C]"
              >
                Cómo se calcula
              </a>
              <a
                href="#reportes"
                className="transition-colors hover:text-[#0C130C]"
              >
                Reportes
              </a>
            </nav>
            <div className="flex items-center gap-2">
              <a
                href="#reportes"
                className="rounded-full border border-[#DDE2D8] bg-white px-3 py-1.5 text-[12px] font-bold text-[#0C130C] transition-colors hover:border-[#7AC11E] md:hidden"
              >
                Reportes
              </a>
              <div className="hidden md:block">
                <Button variant="secondary" size="sm" onClick={onPrimaryAction}>
                  Conocer la sección <span aria-hidden="true">↗</span>
                </Button>
              </div>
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
