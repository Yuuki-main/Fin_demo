import Image from "next/image";

export default function FundingPartner() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 lg:px-8 pb-8 md:pb-10">
      <div className="flex items-start gap-4 md:gap-5 max-w-2xl">
        <div className="shrink-0 w-14 h-14 md:w-16 md:h-16">
          <Image
            src="/images/nsw-gov-logo.svg"
            alt="NSW Government"
            width={64}
            height={64}
            className="w-full h-full"
          />
        </div>
        <p className="text-sm md:text-[15px] text-brighte-charcoal leading-relaxed pt-1">
          Official financial partner for the NSW Government&apos;s Home Energy Saver loan program,
          helping NSW households lower their energy bills and enhance comfort.
        </p>
      </div>
    </div>
  );
}
