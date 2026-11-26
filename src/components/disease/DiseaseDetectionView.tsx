"use client";

import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type KeyboardEvent } from "react";
import {
  CheckCircle2,
  ImagePlus,
  RotateCcw,
  ScanSearch,
  ShieldAlert,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import {
  PLANNED_DETECTION_PIPELINE,
  SAMPLE_LEAF_PRESETS,
} from "@/lib/data/diseases";
import { diseaseDetector } from "@/lib/services";
import type { DiseaseDetectionResult, DiseaseSeverity } from "@/types";
import { Container } from "@/components/layout";
import { Reveal } from "@/components/motion";
import {
  Badge,
  Button,
  DemoBadge,
  EmptyState,
  ErrorState,
  GlassCard,
  Skeleton,
} from "@/components/ui";

const ACCEPTED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function severityTone(severity: DiseaseSeverity) {
  switch (severity) {
    case "High":
      return "red" as const;
    case "Moderate":
      return "amber" as const;
    case "Low":
    default:
      return "emerald" as const;
  }
}

async function svgUrlToPngFile(url: string, fileName: string): Promise<File> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Could not load sample leaf image.");
  }
  const svgText = await response.text();
  const svgBlob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
  const svgObjectUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Failed to render sample image."));
      image.src = svgObjectUrl;
    });

    const canvas = document.createElement("canvas");
    canvas.width = 480;
    canvas.height = 360;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas context unavailable.");
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error("PNG encoding failed."))),
        "image/png"
      );
    });

    const pngName = fileName.replace(/\.svg$/i, ".png");
    return new File([pngBlob], pngName, { type: "image/png" });
  } finally {
    URL.revokeObjectURL(svgObjectUrl);
  }
}

export function DiseaseDetectionView() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [result, setResult] = useState<DiseaseDetectionResult | null>(null);
  const [loadingPresetId, setLoadingPresetId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const validateAndSelectFile = (file: File | undefined) => {
    if (!file) return;

    if (
      !ACCEPTED_MIME_TYPES.includes(
        file.type as (typeof ACCEPTED_MIME_TYPES)[number]
      )
    ) {
      setFileError(
        "Unsupported file format. Please upload a JPG, PNG, or WEBP image."
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileError(
        `File exceeds the 5 MB limit (${formatBytes(file.size)} selected).`
      );
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const nextUrl = URL.createObjectURL(file);
    setFileError(null);
    setAnalysisError(null);
    setResult(null);
    setSelectedFile(file);
    setPreviewUrl(nextUrl);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    validateAndSelectFile(file);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    validateAndSelectFile(file);
  };

  const handleDropzoneKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      inputRef.current?.click();
    }
  };

  const handleClearImage = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    setFileError(null);
    setAnalysisError(null);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile || isAnalyzing) return;
    setIsAnalyzing(true);
    setAnalysisError(null);
    setResult(null);

    try {
      const detection = await diseaseDetector.detect({
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
        mimeType: selectedFile.type,
      });
      setResult(detection);
    } catch (err) {
      setAnalysisError(
        err instanceof Error
          ? err.message
          : "Unable to analyze the selected image."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLoadSample = async (
    preset: (typeof SAMPLE_LEAF_PRESETS)[number]
  ) => {
    setLoadingPresetId(preset.id);
    setFileError(null);
    try {
      const file = await svgUrlToPngFile(preset.publicPath, preset.fileName);
      validateAndSelectFile(file);
    } catch (err) {
      setFileError(
        err instanceof Error ? err.message : "Failed to load sample image."
      );
    } finally {
      setLoadingPresetId(null);
    }
  };

  return (
    <Container className="py-10 sm:py-14">
      <Reveal>
        <div className="max-w-3xl">
          <DemoBadge
            status="Demo"
            explanation="Demonstration workflow — leaf classification uses a deterministic sample set, not a trained vision model."
          />
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
            AI Plant Disease Detection
          </h1>
          <p className="mt-3 text-base text-[#526158]">
            Upload a leaf photo (JPG, PNG, or WEBP up to 5 MB) to preview our
            structured foliar inspection report and general good-practice
            checklists.
          </p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Upload & Preview */}
        <div className="space-y-6 lg:col-span-6">
          <GlassCard className="p-6">
            <h2 className="text-lg font-bold text-forest">1. Upload Leaf Image</h2>
            <p className="mt-1 text-sm text-[#526158]">
              Drag and drop an image below, browse from your device, or load a
              sample illustration.
            </p>

            <input
              ref={inputRef}
              id="disease-image-input"
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="sr-only"
            />

            <div
              role="button"
              tabIndex={0}
              aria-label="Upload leaf image by clicking or pressing Enter, or drag and drop a JPG, PNG, or WEBP file up to 5 MB"
              onClick={() => inputRef.current?.click()}
              onKeyDown={handleDropzoneKeyDown}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
                isDragging
                  ? "border-emerald bg-emerald/10"
                  : "border-[#c4d1c2] bg-offwhite/70 hover:border-emerald hover:bg-offwhite"
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald/12 text-emerald">
                <Upload className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm font-semibold text-forest">
                Drop leaf photo here or click to browse
              </p>
              <p className="mt-1 text-xs text-[#526158]">
                Accepted: JPG, PNG, WEBP · Max size: 5 MB
              </p>
            </div>

            {fileError ? (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
              >
                {fileError}
              </div>
            ) : null}

            {/* Sample leaf quick loaders */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#526158]">
                Or test with a sample illustration
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {SAMPLE_LEAF_PRESETS.map((preset) => (
                  <Button
                    key={preset.id}
                    variant="outline"
                    size="sm"
                    disabled={loadingPresetId === preset.id || isAnalyzing}
                    onClick={() => handleLoadSample(preset)}
                  >
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    {loadingPresetId === preset.id ? "Loading..." : preset.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Image Preview */}
            {selectedFile && previewUrl ? (
              <div className="mt-6 rounded-2xl border border-[#dce4da] bg-offwhite p-4">
                <div className="overflow-hidden rounded-xl border border-[#dce4da] bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl}
                    alt={`Selected leaf preview: ${selectedFile.name}`}
                    className="max-h-64 w-full object-contain"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-forest">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-[#526158]">
                      {formatBytes(selectedFile.size)} · {selectedFile.type}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearImage}
                    disabled={isAnalyzing}
                    aria-label="Remove selected image"
                    className="text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Remove
                  </Button>
                </div>
              </div>
            ) : null}

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                variant="primary"
                onClick={handleAnalyze}
                disabled={!selectedFile || isAnalyzing}
              >
                <ScanSearch className="h-4 w-4" aria-hidden="true" />
                {isAnalyzing ? "Analyzing sample..." : "Analyze Leaf"}
              </Button>
              <Button
                variant="outline"
                onClick={handleClearImage}
                disabled={(!selectedFile && !result && !fileError) || isAnalyzing}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </Button>
            </div>
          </GlassCard>

          {/* How real detection will work */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-forest">
                How real detection will work
              </h2>
              <DemoBadge status="Planned" compact />
            </div>
            <p className="mt-1 text-sm text-[#526158]">
              Planned architecture behind the{" "}
              <code className="rounded bg-offwhite px-1.5 py-0.5 text-xs font-semibold text-forest">
                HttpDetector
              </code>{" "}
              adapter:
            </p>
            <ol className="mt-4 space-y-3">
              {PLANNED_DETECTION_PIPELINE.map((item) => (
                <li
                  key={item.step}
                  className="rounded-xl border border-[#dce4da] bg-offwhite/70 p-3.5"
                >
                  <p className="text-sm font-semibold text-forest">{item.step}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#526158]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </GlassCard>
        </div>

        {/* Right: Results Panel */}
        <div className="lg:col-span-6">
          <GlassCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-forest">
                2. Diagnostic Output
              </h2>
              <Badge tone="lime">DEMO</Badge>
            </div>

            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-950">
              Demonstration result - no AI model is connected.
            </div>

            <div className="mt-6">
              {isAnalyzing ? (
                <div className="space-y-4" aria-busy="true" aria-label="Analyzing leaf image">
                  <Skeleton className="h-7 w-2/3" />
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-32 w-full" />
                </div>
              ) : analysisError ? (
                <ErrorState
                  message={analysisError}
                  onRetry={handleAnalyze}
                />
              ) : result ? (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#dce4da] pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#526158]">
                        {result.cropContext}
                      </p>
                      <h3 className="mt-1 text-2xl font-bold text-forest">
                        {result.diseaseName}
                      </h3>
                    </div>
                    <Badge tone={severityTone(result.severity)}>
                      Severity: {result.severity}
                    </Badge>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#dce4da] bg-offwhite p-4">
                      <p className="text-xs font-medium text-[#526158]">
                        Confidence (Demo value)
                      </p>
                      <p className="mt-1 text-2xl font-extrabold text-forest">
                        {result.demoConfidencePercent}%
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#526158]">
                        Fixed sample value — not model probability
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#dce4da] bg-offwhite p-4">
                      <p className="text-xs font-medium text-[#526158]">
                        Selection Basis
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-forest">
                        <Sparkles className="h-4 w-4 text-emerald" aria-hidden="true" />
                        Deterministic Sample Match
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#526158]">
                        Mapped consistently from image size &amp; name
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-forest">
                      Pattern Summary
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#435249]">
                      {result.summary}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-forest">
                      General Good-Practice Steps
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {result.generalGuidance.map((step, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-[#435249]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl border border-[#dce4da] bg-offwhite p-4 text-xs text-charcoal">
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <p>{result.disclaimer}</p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button
                      variant="primary"
                      onClick={() => inputRef.current?.click()}
                    >
                      Analyze another image
                    </Button>
                    <Button variant="outline" onClick={handleClearImage}>
                      Reset
                    </Button>
                  </div>
                </div>
              ) : (
                <EmptyState
                  title="No leaf image analyzed yet"
                  description="Select or drop a JPG, PNG, or WEBP leaf image on the left, then click Analyze Leaf to preview a deterministic sample diagnosis."
                />
              )}
            </div>
          </GlassCard>
        </div>
      </div>
    </Container>
  );
}
