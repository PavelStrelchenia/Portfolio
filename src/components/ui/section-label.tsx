type SectionLabelProps = {
    number: string;
    label: string;
};

export default function SectionLabel({
    number,
    label,
}: SectionLabelProps) {
    return (
        <div className="flex items-center gap-3.5">
            <span
                aria-hidden="true"
                className="size-2.5 rounded-full bg-primary"
            />
            <span className="font-mono text-caption tracking-wide-tech text-foreground/75 uppercase">
                {number}{" // "}{label}
            </span>
        </div>
    );
}
