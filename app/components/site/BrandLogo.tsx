import Image from "next/image";

import { brand } from "@/app/components/site/site-data";

type BrandLogoProps = {
    mode?: "navbar" | "footer";
};

export function BrandLogo({ mode = "navbar" }: BrandLogoProps) {
    const isNavbar = mode === "navbar";

    return (
        <div className="flex min-w-0 flex-col justify-center">
            <span className={isNavbar ? "relative block h-[1.7rem] w-[8.9rem] sm:h-[2.15rem] sm:w-[11.5rem]" : "relative block h-[2.15rem] w-[11.75rem] sm:h-[3.1rem] sm:w-[18rem]"}>
                <Image
                    src={brand.horizontalLogoSrc}
                    alt={brand.horizontalLogoAlt}
                    fill
                    priority={isNavbar}
                    sizes={isNavbar ? "(max-width: 640px) 142px, 184px" : "(max-width: 640px) 188px, 288px"}
                    className="object-contain object-left"
                />
            </span>

            {isNavbar ? null : (
                <span className="mt-2 max-w-[14rem] text-[0.82rem] leading-5 text-slate-400 sm:mt-3 sm:max-w-none sm:text-sm sm:leading-6">
                    {brand.tagline}
                </span>
            )}
        </div>
    );
}