import TrackDelivery from "@/modules/track-delivery";
import { Suspense } from "react";

const TrackDeliveryPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TrackDelivery />
    </Suspense>
  );
};

export default TrackDeliveryPage;
