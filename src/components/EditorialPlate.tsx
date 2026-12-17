import React from 'react';

interface EditorialPlateProps {
  logoUrl?: string;
  title: string;
  district: string;
  contact: string;
}

export const EditorialPlate: React.FC<EditorialPlateProps> = ({
  logoUrl,
  title,
  district,
  contact,
}) => {
  return (
    <div className="w-full h-full bg-[#F8F7FA] text-[#141414] flex flex-col justify-between p-3 sm:p-5 relative overflow-hidden">
      <div className="flex items-center justify-between gap-1 font-mono text-[8px] sm:text-[9px] tracking-[0.12em] uppercase text-zinc-500">
        <span className="truncate">{district}</span>
        <span className="text-[#6E008E] shrink-0">BAHRAIN</span>
      </div>

      <div className="my-auto flex items-center justify-center">
        {logoUrl ? (
          <div className="w-full bg-white border border-zinc-200 p-2.5 sm:p-4 flex items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <img
              src={logoUrl}
              alt={`${title} official logo`}
              referrerPolicy="no-referrer"
              className="max-h-[56px] sm:max-h-[82px] w-auto object-contain"
            />
          </div>
        ) : (
          <div className="font-display text-lg sm:text-2xl uppercase tracking-tight text-center text-[#6E008E]">
            {title}
          </div>
        )}
      </div>

      <div className="border-t border-zinc-200 pt-2 sm:pt-2.5 flex items-center justify-between gap-2 font-mono text-[8px] sm:text-[9px] tracking-[0.1em] uppercase text-zinc-500">
        <span className="shrink-0">VERIFIED</span>
        <span className="tabular-nums truncate">{contact}</span>
      </div>
    </div>
  );
};
