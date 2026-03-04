import React from "react";

interface HeaderCardProps {
  title: string;
  subtitle: string;
  rightComponent?: React.ReactNode;
}

const HeaderCard: React.FC<HeaderCardProps> = ({
  title,
  subtitle,
  rightComponent,
}) => {
  return (
    <div className="flex items-center justify-between shadow-xs rounded-xl p-5 bg-white">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-dark-gray">{title}</h1>
        <p className="mt-1 text-sm text-light-gray">{subtitle}</p>
      </div>

      {rightComponent && <div>{rightComponent}</div>}
    </div>
  );
};

export default HeaderCard;
