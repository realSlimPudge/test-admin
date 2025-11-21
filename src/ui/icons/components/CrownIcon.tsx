import { IconProps } from "../helpers/type";

const CrownIcon = ({
    stroke = "currentColor",
    size = 20,
    height,
    width,
    ...props
}: IconProps) => (
    <svg
        width={size || width || 24}
        height={size || height || 24}
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <g clipPath="url(#prefix__a)" stroke={stroke} strokeWidth={1.5}>
            <path d="m18.008 11.301.19-2.03c.15-1.593.226-2.39-.047-2.72a.827.827 0 0 0-.563-.305c-.396-.035-.894.531-1.89 1.665-.514.586-.772.88-1.06.925a.77.77 0 0 1-.467-.075c-.266-.134-.442-.496-.796-1.22L11.51 3.72C10.843 2.35 10.509 1.667 10 1.667c-.509 0-.843.684-1.51 2.054L6.624 7.54c-.354.724-.53 1.086-.796 1.22a.77.77 0 0 1-.468.075c-.287-.046-.545-.339-1.06-.925-.995-1.134-1.493-1.7-1.89-1.665a.827.827 0 0 0-.562.306c-.273.33-.198 1.126-.047 2.72l.19 2.03c.315 3.343.473 5.015 1.458 6.023.986 1.008 2.463 1.008 5.417 1.008h2.266c2.954 0 4.431 0 5.417-1.008.985-1.008 1.143-2.68 1.457-6.024Z" />
            <path d="M7.5 15h5" strokeLinecap="round" />
        </g>
        <defs>
            <clipPath id="prefix__a">
                <path fill="#fff" d="M0 0h20v20H0z" />
            </clipPath>
        </defs>
    </svg>
);
export default CrownIcon;
