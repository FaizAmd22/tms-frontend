import { FilledIconProps } from "./types";

const VehicleMonitoringIcon = ({ fillColor, ...others }: FilledIconProps) => {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...others}
    >
      <path
        d="M12.6499 7.31666C12.6499 10.2622 10.2621 12.65 7.31657 12.65M12.6499 7.31666C12.6499 4.37114 10.2621 1.98333 7.31657 1.98333M12.6499 7.31666H13.9832M7.31657 12.65C4.37105 12.65 1.98324 10.2622 1.98324 7.31666M7.31657 12.65V13.9833M1.98324 7.31666C1.98324 4.37114 4.37105 1.98333 7.31657 1.98333M1.98324 7.31666H0.649902M7.31657 1.98333V0.649994M9.31657 7.31666C9.31657 8.42123 8.42114 9.31666 7.31657 9.31666C6.212 9.31666 5.31657 8.42123 5.31657 7.31666C5.31657 6.21209 6.212 5.31666 7.31657 5.31666C8.42114 5.31666 9.31657 6.21209 9.31657 7.31666Z"
        stroke={fillColor}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default VehicleMonitoringIcon;
