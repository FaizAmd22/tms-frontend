import OptimizationRoute from "@/modules/optimiztion-route";
import { Suspense } from "react";

const OptimizationRoutePage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OptimizationRoute />
    </Suspense>
  );
};

export default OptimizationRoutePage;
