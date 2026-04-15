import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Camera } from "lucide-react";

const RealTimeVideo = ({
  isCameraActive,
  setIsCameraActive,
}: {
  isCameraActive: boolean;
  setIsCameraActive: (active: boolean) => void;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraActive(true);
    } catch (err) {
      setError(
        "Error accessing camera: " +
          (err instanceof Error ? err.message : String(err)),
      );
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setIsCameraActive(false);
  };

  useEffect(() => {
    if (!isCameraActive || !videoRef.current || !streamRef.current) return;

    videoRef.current.srcObject = streamRef.current;
    videoRef.current.play().catch(() => {
      // Ignore play errors and let user interaction retry playback.
    });
  }, [isCameraActive]);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, []);
  return (
    <div className="content-stretch flex flex-col h-full w-full items-stretch justify-center rounded-lg relative">
      <div className="relative w-full h-full rounded-lg bg-black overflow-hidden">
        {/* Button overlay */}
        {!isCameraActive && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Button onClick={startCamera}>
              {" "}
              <Camera /> Open Camera
            </Button>
          </div>
        )}
        {/* Video element */}
        {isCameraActive && (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        )}
        {isCameraActive && (
          <div className="absolute top-4 right-4">
            <Button
              variant="destructive"
              className="bg-red-500 hover:bg-red-600 text-white font-[var(--heading)] font-semibold"
              onClick={stopCamera}
            >
              {" "}
              <Camera /> Stop Camera
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RealTimeVideo;
