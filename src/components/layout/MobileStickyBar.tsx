import React from 'react';
import { Button } from '../ui/Button';

interface MobileStickyBarProps {
  onAction: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  onAction,
}) => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E1E5DD] bg-[#F2F4F0]/95 px-4 py-3 backdrop-blur-sm md:hidden">
      <Button
        variant="primary"
        size="lg"
        fullWidth
        onClick={onAction}
        className="py-3.5 text-[14px]"
      >
        Conocer la sección con mayor impacto
      </Button>
    </div>
  );
};
