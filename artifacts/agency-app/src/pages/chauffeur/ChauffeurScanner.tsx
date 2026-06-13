import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Barcode, Camera, Keyboard, Package } from "lucide-react";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { chauffeurAllowedStatuses, findChauffeurParcel, getStatusTone } from "@/lib/mock-chauffeur-data";

const scannerElementId = "chauffeur-barcode-reader";
const barcodeFormats = [
  Html5QrcodeSupportedFormats.CODE_128,
  Html5QrcodeSupportedFormats.CODE_39,
  Html5QrcodeSupportedFormats.CODE_93,
  Html5QrcodeSupportedFormats.EAN_13,
  Html5QrcodeSupportedFormats.EAN_8,
  Html5QrcodeSupportedFormats.ITF,
  Html5QrcodeSupportedFormats.UPC_A,
  Html5QrcodeSupportedFormats.UPC_E,
  Html5QrcodeSupportedFormats.PDF_417,
];

export default function ChauffeurScanner() {
  const [, setLocation] = useLocation();
  const [manualValue, setManualValue] = useState("");
  const [error, setError] = useState("");
  const [cameraReady, setCameraReady] = useState(false);
  const scannedParcel = findChauffeurParcel(manualValue);

  useEffect(() => {
    let mounted = true;
    let started = false;
    const scanner = new Html5Qrcode(scannerElementId, {
      formatsToSupport: barcodeFormats,
      useBarCodeDetectorIfSupported: true,
      verbose: false,
    });

    async function startScanner() {
      try {
        await scanner.start(
          { facingMode: "environment" },
          { fps: 12, qrbox: { width: 300, height: 120 } },
          (decodedText) => {
            const parcel = findChauffeurParcel(decodedText);
            if (parcel) {
              setLocation(`/chauffeur/colis/${parcel.id}`);
              return;
            }
            setManualValue(decodedText);
            setError("Code-barres reconnu, mais colis introuvable");
          },
          undefined,
        );
        started = true;
        if (!mounted) {
          await stopScanner();
          return;
        }
        setCameraReady(true);
      } catch {
        if (mounted) {
          setCameraReady(false);
          setError("Lecture code-barres indisponible. Utilisez la saisie manuelle.");
        }
      }
    }

    startScanner();

    return () => {
      mounted = false;
      if (!started) {
        clearScanner();
        return;
      }

      stopScanner();
    };

    async function stopScanner() {
      try {
        await scanner.stop();
      } catch {
        // Ignore scanner shutdown races while changing routes.
      }
      clearScanner();
    }

    function clearScanner() {
      try {
        scanner.clear();
      } catch {
        // The scanner element can already be detached during navigation.
      }
    }
  }, [setLocation]);

  function submitManual(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parcel = findChauffeurParcel(manualValue);
    if (!parcel) {
      setError("Colis introuvable");
      return;
    }
    setLocation(`/chauffeur/colis/${parcel.id}`);
  }

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-black md:text-3xl">Scanner un code-barres</h1>
        <p className="mt-1 text-sm font-medium text-slate-400">Alignez le code-barres du colis dans le cadre ou saisissez le numéro du colis.</p>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(340px,0.85fr)] lg:items-start">
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-[#152342] shadow-dashboard">
        <div className="relative aspect-[3/4] max-h-[520px] min-h-[360px] lg:aspect-video lg:max-h-none lg:min-h-[440px]">
          <div id={scannerElementId} className="h-full w-full overflow-hidden [&_div]:border-0 [&_video]:h-full [&_video]:w-full [&_video]:object-cover" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-32 w-[82%] rounded-2xl border-2 border-primary shadow-[0_0_0_999px_rgba(21,35,66,0.45)]" />
          </div>
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 p-3 text-sm font-bold text-[#152342] shadow-dashboard">
            <div className="flex items-center gap-2">
              <Camera className="h-4 w-4 text-primary" />
              {cameraReady ? "Lecteur code-barres actif" : "Activation du lecteur"}
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-5">
      <form onSubmit={submitManual} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-dashboard">
        <label className="block">
          <span className="mb-2 flex items-center gap-2 text-sm font-bold">
            <Keyboard className="h-4 w-4 text-primary" />
            Saisie manuelle
          </span>
          <Input
            value={manualValue}
            onChange={(event) => {
              setManualValue(event.target.value);
              setError("");
            }}
            placeholder="Ex: CT-2026-58392 ou valeur du code-barres"
            className="h-11 rounded-xl border-slate-200"
          />
        </label>
        {error && <p className="mt-3 text-sm font-bold text-red-600">{error}</p>}
        <Button type="submit" className="mt-3 h-11 w-full rounded-xl bg-primary font-black text-white hover:bg-primary/90">
          Rechercher le colis
        </Button>
      </form>

      {scannedParcel && (
        <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-dashboard">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-primary">
              <Package className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-black">{scannedParcel.number}</h2>
              <p className="text-sm font-medium text-slate-400">
                {scannedParcel.senderName} · {scannedParcel.destinationCity}, {scannedParcel.destinationCountry}
              </p>
              <span className={`mt-3 inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${getStatusTone(scannedParcel.status)}`}>
                {scannedParcel.status}
              </span>
            </div>
          </div>
          <div className="mt-4 grid gap-3">
            {chauffeurAllowedStatuses.map((status) => (
              <Link key={status} href={`/chauffeur/colis/${scannedParcel.id}`} className="block">
                <Button variant="outline" className="h-10 w-full justify-start rounded-xl border-slate-200 text-sm font-bold">
                  <Barcode className="mr-2 h-4 w-4 text-primary" />
                  {status}
                </Button>
              </Link>
            ))}
          </div>
        </section>
      )}
      </div>
      </div>
    </div>
  );
}
