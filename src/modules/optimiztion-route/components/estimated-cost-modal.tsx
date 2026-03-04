"use client";

import FuelIcon from "@/shared/components/icons/fuel-icon";
import HighwayIcon from "@/shared/components/icons/highway-icon";
import Modals from "@/shared/ui/modal";

interface CostDetail {
  fuelCost: number;
  fuelRate: number;
  distance: number;
  tollCost: number;
}

interface EstimatedCostModalProps {
  open: boolean;
  onClose: () => void;
  stopName: string;
  costDetail: CostDetail;
}

function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

const EstimatedCostModal = ({
  open,
  onClose,
  stopName,
  costDetail,
}: EstimatedCostModalProps) => {
  const { fuelCost, fuelRate, distance, tollCost } = costDetail;

  return (
    <Modals modalOpen={open} handleClick={onClose} handleCancel={onClose}>
      <div className="pb-2 pt-1">
        <h2 className="mb-6 pb-5 text-lg font-semibold text-dark-gray border-b border-border ">
          Estimated Cost - {stopName}
        </h2>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3">
            <FuelIcon fillColor="var(--color-primary)" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-dark-gray">Fuel Cost</p>
              <p className="text-xs text-light-gray">
                Rp {fuelRate.toLocaleString("id-ID")}/km x {distance} km
              </p>
            </div>
            <span className="text-sm font-semibold text-dark-gray">
              {formatRupiah(fuelCost)}
            </span>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3">
            <HighwayIcon fillColor="var(--color-primary)" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-dark-gray">Toll Cost</p>
              <p className="text-xs text-light-gray">Estimated Cost</p>
            </div>
            <span className="text-sm font-semibold text-dark-gray">
              {tollCost === 0 ? "Rp 0" : formatRupiah(tollCost)}
            </span>
          </div>
        </div>
      </div>
    </Modals>
  );
};

export default EstimatedCostModal;
