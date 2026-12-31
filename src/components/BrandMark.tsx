import { withBasePath } from '@/config/site-config';

export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  if (inverted) {
    return (
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath('/Avatar.png')}
          alt=""
          width={32}
          height={32}
          className="h-8 w-8 shrink-0 rounded-[6px] object-cover"
        />
        <span className="font-sans text-[20px] font-semibold leading-none tracking-[-0.02em] text-white">
          Waterfalls
        </span>
      </span>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={withBasePath('/Waterfalls.png')}
      alt="Waterfalls"
      width={891}
      height={148}
      className="h-7 w-auto shrink-0 object-contain md:h-8"
    />
  );
}
