import DeliverySummary from "@/modules/delivery-summary";
import { Suspense } from "react";

const DeliverySummaryPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DeliverySummary />
    </Suspense>
  );
};

export default DeliverySummaryPage;
