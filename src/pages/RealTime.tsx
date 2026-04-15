import Header from "@/components/Header";
import AppLayout from "@/applayout";
import { Badge } from "@/components/ui/badge";
import RealTimeVideo from "@/components/realtime-video";
import { useState } from "react";

const RealTime = () => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  return (
    <AppLayout>
      <div className="flex w-full items-start justify-between gap-4">
        <Header
          title="Real Time Inference"
          description="Use our pipine in real time by using any capturing device below."
          className="flex-1"
        />
        <div className="flex h-full items-center justify-center self-center px-4 py-2">
          <Badge variant={`${isCameraActive ? "success" : "destructive"}`}>
            {isCameraActive ? "Active" : "Inactive"}
          </Badge>
        </div>
      </div>

      {/* Video and logs */}
      <div className="content-stretch w-full flex flex-grow gap-2 h-[610px] items-stretch">
        {/* Video container */}
        <RealTimeVideo
          isCameraActive={isCameraActive}
          setIsCameraActive={setIsCameraActive}
        />
        {/* Log container */}
        <div className="content-stretch border border-[#E3E3E3] rounded-lg w-[300px] h-full">
          <div className="p-[16px] flex font-heading font-bold text-[#3C4A6A] bg-[#BED5FB] text-[14px] tracking-[3%] uppercase">
            Inference Logs
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default RealTime;
