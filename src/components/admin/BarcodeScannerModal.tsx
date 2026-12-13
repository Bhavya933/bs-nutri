import React, { useEffect, useRef, useState } from 'react';
import { Camera, Check, ScanBarcode, X } from 'lucide-react';
import { DashboardThemeTokens } from './adminThemes';

interface BarcodeScannerModalProps {
  isOpen: boolean;
  theme: DashboardThemeTokens;
  orderNumber: string;
  initialValue?: string;
  onDetected: (awb: string, markDispatched: boolean) => void;
  onClose: () => void;
}

declare global {
  interface Window {
    BarcodeDetector?: new (options?: { formats?: string[] }) => {
      detect: (source: ImageBitmapSource) => Promise<Array<{ rawValue: string }>>;
    };
  }
}

export const BarcodeScannerModal: React.FC<BarcodeScannerModalProps> = ({
  isOpen,
  theme,
  orderNumber,
  initialValue = '',
  onDetected,
  onClose
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [scannedCode, setScannedCode] = useState(initialValue);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [detectorSupported, setDetectorSupported] = useState<boolean>(false);
  const [markDispatched, setMarkDispatched] = useState<boolean>(true);
  const markDispatchedRef = useRef(markDispatched);
  const onDetectedRef = useRef(onDetected);

  markDispatchedRef.current = markDispatched;
  onDetectedRef.current = onDetected;

  useEffect(() => {
    if (!isOpen) return;
    setScannedCode(initialValue);
    setCameraError(null);

    let cancelled = false;
    let rafId = 0;

    const startCamera = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraError('Camera unavailable in this browser. Use USB scanner or enter code below.');
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        if (typeof window.BarcodeDetector === 'function') {
          setDetectorSupported(true);
          const detector = new window.BarcodeDetector({
            formats: ['code_128', 'code_39', 'ean_13', 'ean_8', 'qr_code', 'codabar', 'itf']
          });

          const scanFrame = async () => {
            if (cancelled) return;
            if (videoRef.current && videoRef.current.readyState >= 2) {
              try {
                const barcodes = await detector.detect(videoRef.current);
                if (barcodes.length > 0 && barcodes[0].rawValue) {
                  const raw = barcodes[0].rawValue.trim();
                  if (raw) {
                    setScannedCode(raw);
                    onDetectedRef.current(raw, markDispatchedRef.current);
                    return;
                  }
                }
              } catch {
                // ignore frame decode glitches
              }
            }
            rafId = requestAnimationFrame(scanFrame);
          };
          rafId = requestAnimationFrame(scanFrame);
        } else {
          setDetectorSupported(false);
          setCameraError(
            'Live auto-decode is supported on Chrome/Android. You can point a USB barcode scanner or enter the AWB below.'
          );
        }
      } catch {
        setCameraError('Camera permission denied or no camera found. Use USB scanner or enter AWB below.');
      }
    };

    startCamera();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [isOpen, initialValue]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = scannedCode.trim();
    if (!cleaned) return;
    onDetected(cleaned, markDispatched);
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div
        className={`relative w-full max-w-md ${theme.modalBg} rounded-3xl border ${theme.cardBorder} p-6 shadow-2xl space-y-4`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`p-2 rounded-xl ${theme.accentSoftBg} ${theme.accentSoftText}`}>
              <ScanBarcode size={18} />
            </span>
            <div>
              <h3 className={`font-heading font-black text-base ${theme.headingText}`}>
                Scan AWB Barcode
              </h3>
              <p className={`text-[11px] ${theme.mutedText}`}>Order #{orderNumber}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`p-1.5 rounded-full ${theme.cardMutedBg} ${theme.mutedText} cursor-pointer`}
          >
            <X size={16} />
          </button>
        </div>

        {/* Camera Viewport */}
        <div className="relative rounded-2xl overflow-hidden bg-black aspect-video flex items-center justify-center border border-white/10">
          <video ref={videoRef} playsInline muted className="w-full h-full object-cover" />
          <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-16 border-2 border-amber-400/80 rounded-xl pointer-events-none shadow-[0_0_0_9999px_rgba(0,0,0,0.28)]" />
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-center">
            <span className="px-2.5 py-1 rounded-full bg-black/70 text-white text-[10px] font-bold flex items-center gap-1.5">
              <Camera size={12} className="text-amber-300" />
              <span>
                {detectorSupported
                  ? 'Align courier barcode inside frame'
                  : 'Camera preview active • USB scanner / input ready'}
              </span>
            </span>
          </div>
        </div>

        {cameraError && (
          <p className={`text-[11px] px-3 py-2 rounded-xl ${theme.cardMutedBg} border ${theme.cardBorder} ${theme.mutedText}`}>
            {cameraError}
          </p>
        )}

        {/* USB Barcode Scanner / Fallback Input */}
        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className={`block text-[11px] font-bold mb-1 ${theme.mutedText}`}>
              Scanned / USB Barcode AWB Number
            </label>
            <input
              type="text"
              autoFocus
              value={scannedCode}
              onChange={(e) => setScannedCode(e.target.value)}
              placeholder="Scan barcode or type AWB number..."
              className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl font-mono font-bold ${theme.accentSoftText} focus:outline-none`}
            />
          </div>

          <label className={`flex items-center gap-2 cursor-pointer text-[11px] font-semibold ${theme.bodyText}`}>
            <input
              type="checkbox"
              checked={markDispatched}
              onChange={(e) => setMarkDispatched(e.target.checked)}
              className="rounded"
            />
            <span>Automatically mark order as Dispatched after saving AWB</span>
          </label>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className={`flex-1 py-2.5 rounded-xl border ${theme.cardBorder} ${theme.bodyText} font-bold cursor-pointer`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`flex-1 py-2.5 rounded-xl ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentText} font-black flex items-center justify-center gap-1.5 cursor-pointer`}
            >
              <Check size={14} />
              <span>Save AWB</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
