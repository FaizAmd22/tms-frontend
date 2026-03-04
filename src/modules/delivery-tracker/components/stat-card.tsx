import { TrendDown01, TrendUp01 } from "@untitledui/icons";
import React from "react";

interface StatCardProps {
  title: string;
  value: number;
  trend: number;
  iconBg: string;
  icon: React.ReactNode;
}

const StatCard = ({ title, value, trend, iconBg, icon }: StatCardProps) => {
  return (
    <div className="flex flex-col flex-1 justify-center gap-2 rounded-xl shadow-xs bg-background px-5 py-5">
      <div className="w-full flex gap-3 items-center">
        <div
          className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
        >
          {icon}
        </div>
        <p className="text-md text-dark-gray">{title}</p>
      </div>

      <div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-3xl font-semibold text-dark-gray">{value}</span>
          {trend >= 0 ? (
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-success">
                +{trend} from last month
              </p>
              <TrendUp01 className="w-4 h-4 text-success" />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-error">
                {trend} from last month
              </p>
              <TrendDown01 className="w-4 h-4 text-error" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
