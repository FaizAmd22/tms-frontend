import { FilledIconProps } from "./types";

const PointOfInterestIcon = ({ fillColor, ...others }: FilledIconProps) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...others}
    >
      <g clipPath="url(#clip0_129_385)">
        <path
          d="M3.3335 9.52423C2.09925 10.0687 1.3335 10.8274 1.3335 11.6667C1.3335 13.3235 4.31826 14.6667 8.00016 14.6667C11.6821 14.6667 14.6668 13.3235 14.6668 11.6667C14.6668 10.8274 13.9011 10.0687 12.6668 9.52423M12.0002 5.33333C12.0002 8.04247 9.00016 9.33333 8.00016 11.3333C7.00016 9.33333 4.00016 8.04247 4.00016 5.33333C4.00016 3.12419 5.79102 1.33333 8.00016 1.33333C10.2093 1.33333 12.0002 3.12419 12.0002 5.33333ZM8.66683 5.33333C8.66683 5.70152 8.36835 5.99999 8.00016 5.99999C7.63197 5.99999 7.3335 5.70152 7.3335 5.33333C7.3335 4.96514 7.63197 4.66666 8.00016 4.66666C8.36835 4.66666 8.66683 4.96514 8.66683 5.33333Z"
          stroke={fillColor}
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_129_385">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default PointOfInterestIcon;
