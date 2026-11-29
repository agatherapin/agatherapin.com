import { iconPath, type IconName } from '@/lib/icons/geometry';

// Flat line version of the chrome icons, for the interface.
// Sized in em and coloured with currentColor, so it follows the text around it.

const paths = new Map<IconName, string>();
function pathFor(name: IconName) {
    let d = paths.get(name);
    if (!d) {
        d = iconPath(name);
        paths.set(name, d);
    }
    return d;
}

export type { IconName };

export default function Icon({
    name,
    rotate = 0,
    size = '1em',
    weight,
    className,
    label,
}: Readonly<{
    name: IconName;
    /** Degrees, clockwise: the arrow points right, 90 = down, 180 = left, -90 = up. */
    rotate?: number;
    size?: string | number;
    /** Line thickness in icon units (the icon box is 2.6 wide). Default: --icon-weight in globals.css. */
    weight?: number;
    className?: string;
    /** Accessible name; leave empty when the icon sits next to visible text. */
    label?: string;
}>) {
    return (
        <svg
            className={className ? `icon ${className}` : 'icon'}
            viewBox="-1.3 -1.3 2.6 2.6"
            width={size}
            height={size}
            role={label ? 'img' : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            focusable="false"
        >
            <path
                d={pathFor(name)}
                transform={rotate ? `rotate(${rotate})` : undefined}
                fill="none"
                stroke="currentColor"
                style={weight ? { strokeWidth: weight } : undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
