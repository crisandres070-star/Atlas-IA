type SectionHeadingProps = {
    eyebrow: string;
    title: string;
    description: string;
    align?: "left" | "center";
};

export function SectionHeading({
    eyebrow,
    title,
    description,
    align = "left",
}: SectionHeadingProps) {
    const centered = align === "center";

    return (
        <div
            className={
                centered
                    ? "mx-auto mb-16 flex max-w-[56rem] flex-col items-center text-center sm:mb-20"
                    : "mb-14 max-w-[56rem] sm:mb-16"
            }
        >
            <div className="flex items-center gap-3">
                <span
                    className="hidden h-px w-14 sm:block"
                    style={{ background: "linear-gradient(90deg, transparent, rgb(255 255 255 / 0.08), rgb(var(--atlas-brand-cyan-rgb) / 0.6))" }}
                />
                <span className="atlas-brand-badge inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.26em] sm:px-4 sm:py-1.5 sm:text-[0.66rem] sm:tracking-[0.32em]">
                    <span className="atlas-brand-dot h-1.5 w-1.5 rounded-full" />
                    {eyebrow}
                </span>
                {centered ? (
                    <span
                        className="hidden h-px w-14 sm:block"
                        style={{ background: "linear-gradient(270deg, transparent, rgb(255 255 255 / 0.08), rgb(var(--atlas-brand-violet-rgb) / 0.62))" }}
                    />
                ) : null}
            </div>
            <h2 className="mt-6 max-w-[17ch] text-balance font-display text-[2.15rem] font-medium leading-[1.04] tracking-[-0.04em] text-white sm:text-[3.35rem] lg:text-[4.1rem]">
                {title}
            </h2>
            <p className="mt-5 max-w-[46rem] text-pretty text-[0.96rem] leading-7 text-slate-300 sm:text-[1.08rem] sm:leading-[2.05rem]">
                {description}
            </p>
        </div>
    );
}