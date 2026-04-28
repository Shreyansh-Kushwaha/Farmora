"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import {
  Upload,
  Sparkles,
  Camera,
  ShieldCheck,
  Leaf,
  AlertTriangle,
  Activity,
  CheckCircle2,
  ImageIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { RECENT_DIAGNOSES } from "@/lib/mock/data";
import type { CropType, Diagnosis, Severity } from "@/lib/types";
import { formatRelative } from "@/lib/utils";

// v1 scope: PlantVillage-trained model has reliable coverage only for these 3 crops.
// Rice, Wheat, Banana, Cotton are roadmap items — see README.
const CROPS: CropType[] = ["Tomato", "Potato", "Corn"];

// Resize to fit within maxEdge px and re-encode as JPEG.
// Keeps requests well under serverless body-size limits and speeds HF inference.
function downscaleImage(file: File, maxEdge: number, quality: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error("canvas unsupported"));
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("image decode failed"));
    };
    img.src = url;
  });
}

const SEVERITY_VARIANT: Record<Severity, "success" | "warning" | "destructive"> = {
  Low: "success",
  Moderate: "warning",
  High: "destructive",
  Critical: "destructive",
};

export function DiagnoseClient() {
  const [crop, setCrop] = useState<CropType>("Tomato");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Diagnosis | null>(null);
  const [history, setHistory] = useState<Diagnosis[]>(RECENT_DIAGNOSES);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }
    try {
      const dataUrl = await downscaleImage(file, 1024, 0.85);
      setPreviewUrl(dataUrl);
    } catch {
      toast.error("Could not read image — try a different file");
    }
  }

  async function runDiagnosis() {
    if (!previewUrl) {
      toast.error("Upload a photo first");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ crop, imageDataUrl: previewUrl }),
      });
      if (!res.ok) throw new Error("Server error");
      const data: Diagnosis = await res.json();
      data.imageUrl = previewUrl;
      setResult(data);
      setHistory((h) => [data, ...h].slice(0, 8));
      toast.success(`Identified: ${data.disease}`, {
        description: `${Math.round(data.confidence * 100)}% confidence`,
      });
    } catch (e) {
      toast.error("Diagnosis failed", { description: (e as Error).message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-lg">Upload a photo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label className="mb-2 block">Crop type</Label>
              <Select value={crop} onValueChange={(v) => setCrop(v as CropType)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CROPS.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end gap-2">
              <Button variant="outline" className="w-full" onClick={() => fileRef.current?.click()}>
                <Camera className="h-4 w-4" /> Take photo / pick file
              </Button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                capture="environment"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                }}
              />
            </div>
          </div>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const f = e.dataTransfer.files?.[0];
              if (f) handleFile(f);
            }}
            className="relative grid place-items-center rounded-2xl border-2 border-dashed bg-muted/30 p-6 transition-colors hover:bg-muted/40"
          >
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={previewUrl} alt="upload preview" className="max-h-72 rounded-xl object-contain" />
            ) : (
              <div className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-leaf-100 text-leaf-700 dark:bg-leaf-900/40 dark:text-leaf-200">
                  <Upload className="h-6 w-6" />
                </div>
                <p className="text-sm font-medium text-foreground">Drop a leaf photo here</p>
                <p className="text-xs">PNG or JPG · ideally a single focused leaf, well-lit</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              Tip: capture both healthy and affected portions for higher accuracy.
            </p>
            <Button onClick={runDiagnosis} disabled={loading || !previewUrl}>
              {loading ? (
                <>
                  <Activity className="h-4 w-4 animate-pulse" /> Analyzing…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" /> Run diagnosis
                </>
              )}
            </Button>
          </div>

          {loading && (
            <div className="space-y-2 rounded-xl border bg-muted/20 p-4">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          )}

          {result && (() => {
            const uncertain = result.disease.startsWith("Uncertain");
            return (
              <Card className={
                uncertain
                  ? "border-amber-200 bg-amber-50/50 dark:border-amber-900 dark:bg-amber-900/20"
                  : "border-leaf-200 bg-leaf-50/40 dark:border-leaf-900 dark:bg-leaf-900/20"
              }>
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        {uncertain ? (
                          <Badge variant="warning">Low confidence</Badge>
                        ) : (
                          <Badge variant={SEVERITY_VARIANT[result.severity]}>{result.severity}</Badge>
                        )}
                        <span className="text-xs text-muted-foreground">{result.crop}</span>
                      </div>
                      <h3 className="mt-1 font-display text-xl font-semibold">{result.disease}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">{uncertain ? "Top guess" : "Confidence"}</p>
                      <p className={
                        "font-display text-xl font-semibold " +
                        (uncertain ? "text-amber-700 dark:text-amber-300" : "text-leaf-700 dark:text-leaf-300")
                      }>
                        {Math.round(result.confidence * 100)}%
                      </p>
                    </div>
                  </div>
                  <Progress value={result.confidence * 100} className="mt-3 h-1.5" />
                  <p className="mt-4 text-sm leading-relaxed">
                    <span className="font-medium">{uncertain ? "Why: " : "Cause: "}</span>
                    <span className="text-muted-foreground">{result.cause}</span>
                  </p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold">
                        <AlertTriangle className="h-4 w-4 text-amber-600" />
                        {uncertain ? "Try this" : "Treatment"}
                      </p>
                      <ul className="space-y-1.5 text-sm text-muted-foreground">
                        {result.treatment.map((t, i) => (
                          <li key={i} className="flex gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf-600" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold">
                        <ShieldCheck className="h-4 w-4 text-leaf-600" />
                        {uncertain ? "Next" : "Prevention"}
                      </p>
                      <ul className="space-y-1.5 text-sm text-muted-foreground">
                        {result.prevention.map((t, i) => (
                          <li key={i} className="flex gap-2">
                            <Leaf className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf-600" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {uncertain && (
                    <div className="mt-4 flex justify-end">
                      <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                        <Camera className="h-4 w-4" /> Take another photo
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })()}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-leaf-600" /> History
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {history.map((d) => (
            <div key={d.id} className="rounded-xl border p-3">
              <div className="flex items-center gap-2">
                <Badge variant={SEVERITY_VARIANT[d.severity]} className="text-[10px]">
                  {d.severity}
                </Badge>
                <span className="text-xs text-muted-foreground">{d.crop}</span>
              </div>
              <p className="mt-1 text-sm font-semibold">{d.disease}</p>
              <p className="text-xs text-muted-foreground">
                {Math.round(d.confidence * 100)}% · {formatRelative(d.createdAt)}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
