
import CleaningServicePage from "./cleaningService/page";
import NinexConnectBrandPage from "./ninexConnectBrand/page";
import NineXConnectServicePage from "./ninexconnectService/page";
import NinexDevOpsPage from "./ninexdevOpsBrand/page";
import NinexDevOpsServicePage from "./ninexDevOpsService/page";
import NinexFoldPage from "./ninexFold/page";
import NinexScaleBrandPage from "./ninexscaleBrand/page";
import NinexScaleServicePage from "./ninexscaleService/page";

export default function Page() {
  return (
    <main className="bg-white w-full">
     <NinexFoldPage />
      {/* <NinexDevOpsServicePage /> */}
      {/* <NinexDevOpsPage /> */}
      {/* <NinexScaleServicePage /> */}
      {/* <NinexScaleBrandPage /> */}
      {/* <NinexConnectBrandPage /> */}
      {/* <CleaningServicePage /> */}
      {/* <NineXConnectServicePage /> */}
    </main>
  );
}

