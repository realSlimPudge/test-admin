import { IconProps } from "../helpers/type";

const UserIcon = ({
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
        <circle cx={10} cy={5} r={3.333} stroke={stroke} strokeWidth={1.5} />
        <path
            d="M16.667 14.583c0 2.071 0 3.75-6.667 3.75s-6.667-1.679-6.667-3.75c0-2.07 2.985-3.75 6.667-3.75s6.667 1.68 6.667 3.75Z"
            stroke={stroke}
            strokeWidth={1.5}
        />
    </svg>
);
export default UserIcon;
