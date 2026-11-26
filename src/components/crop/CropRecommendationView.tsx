"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { FlaskConical, RotateCcw, Sprout } from "lucide-react";
import { SAMPLE_CROP_INPUT } from "@/lib/crop/demoRecommender";
import { cropRecommender } from "@/lib/services";
import type { CropInput, CropRecommendationResponse } from "@/types";
import { Container } from "@/components/layout";
import { Reveal } from "@/components/motion";
import {
  Badge,
  Button,
  DemoBadge,
  EmptyState,
  ErrorState,
  FormField,
  GlassCard,
  Skeleton,
} from "@/components/ui";

const cropSchema = z.object({
  nitrogen: z
    .number({ message: "Nitrogen is required" })
    .min(0, "Minimum 0 kg/ha")
    .max(300, "Maximum 300 kg/ha"),
  phosphorus: z
    .number({ message: "Phosphorus is required" })
    .min(0, "Minimum 0 kg/ha")
    .max(200, "Maximum 200 kg/ha"),
  potassium: z
    .number({ message: "Potassium is required" })
    .min(0, "Minimum 0 kg/ha")
    .max(300, "Maximum 300 kg/ha"),
  ph: z
    .number({ message: "Soil pH is required" })
    .min(0, "pH must be at least 0")
    .max(14, "pH must be at most 14"),
  temperature: z
    .number({ message: "Temperature is required" })
    .min(-10, "Minimum -10 °C")
    .max(55, "Maximum 55 °C"),
  humidity: z
    .number({ message: "Humidity is required" })
    .min(0, "Minimum 0%")
    .max(100, "Maximum 100%"),
  rainfall: z
    .number({ message: "Rainfall is required" })
    .min(0, "Minimum 0 mm")
    .max(600, "Maximum 600 mm"),
});

type CropFormValues = z.infer<typeof cropSchema>;

const FIELD_METADATA: Array<{
  name: keyof CropFormValues;
  label: string;
  unit: string;
  step: string;
  hint: string;
}> = [
  {
    name: "nitrogen",
    label: "Nitrogen (N)",
    unit: "kg/ha",
    step: "1",
    hint: "0 – 300 kg/ha",
  },
  {
    name: "phosphorus",
    label: "Phosphorus (P)",
    unit: "kg/ha",
    step: "1",
    hint: "0 – 200 kg/ha",
  },
  {
    name: "potassium",
    label: "Potassium (K)",
    unit: "kg/ha",
    step: "1",
    hint: "0 – 300 kg/ha",
  },
  {
    name: "ph",
    label: "Soil pH",
    unit: "0 – 14",
    step: "0.1",
    hint: "Neutral is around 6.5 – 7.0",
  },
  {
    name: "temperature",
    label: "Temperature",
    unit: "°C",
    step: "0.5",
    hint: "-10 – 55 °C",
  },
  {
    name: "humidity",
    label: "Relative Humidity",
    unit: "%",
    step: "1",
    hint: "0 – 100%",
  },
  {
    name: "rainfall",
    label: "Seasonal Rainfall",
    unit: "mm",
    step: "1",
    hint: "0 – 600 mm",
  },
];

export function CropRecommendationView() {
  const [response, setResponse] = useState<CropRecommendationResponse | null>(
    null
  );
  const [selectedCropIndex, setSelectedCropIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<CropInput | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CropFormValues>({
    resolver: zodResolver(cropSchema),
    mode: "onBlur",
    defaultValues: {
      nitrogen: undefined,
      phosphorus: undefined,
      potassium: undefined,
      ph: undefined,
      temperature: undefined,
      humidity: undefined,
      rainfall: undefined,
    },
  });

  const runRecommendation = async (values: CropFormValues) => {
    setIsLoading(true);
    setSubmitError(null);
    setLastSubmitted(values);
    try {
      const result = await cropRecommender.recommend(values);
      setResponse(result);
      setSelectedCropIndex(0);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to calculate crop suitability."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadSample = () => {
    reset(SAMPLE_CROP_INPUT);
    setSubmitError(null);
  };

  const handleReset = () => {
    reset({
      nitrogen: undefined,
      phosphorus: undefined,
      potassium: undefined,
      ph: undefined,
      temperature: undefined,
      humidity: undefined,
      rainfall: undefined,
    });
    setResponse(null);
    setSubmitError(null);
    setSelectedCropIndex(0);
  };

  const activeCrop = response?.recommendations[selectedCropIndex] ?? null;

  return (
    <Container className="py-10 sm:py-14">
      <Reveal>
        <div className="max-w-3xl">
          <DemoBadge
            status="Rule-based demo"
            explanation="Rule-based demo - not a trained model. Scores compare your inputs against deterministic crop suitability ranges."
          />
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
            Crop Recommendation Advisor
          </h1>
          <p className="mt-3 text-base text-[#526158]">
            Enter field nutrient levels and climate conditions to inspect the top
            three candidate crops and see how each input contributes to the
            score.
          </p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Input Form */}
        <GlassCard className="p-6 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-forest">
              Soil &amp; Climate Inputs
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLoadSample}
              disabled={isSubmitting || isLoading}
            >
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              Load sample values
            </Button>
          </div>
          <p className="mt-1 text-xs text-[#526158]">
            Sample values represent an illustrative loam &amp; warm-season
            climate profile.
          </p>

          <form
            onSubmit={handleSubmit(runRecommendation)}
            noValidate
            className="mt-5 space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {FIELD_METADATA.map((field) => {
                const fieldError = errors[field.name]?.message;
                const describedBy = fieldError
                  ? `${field.name}-error`
                  : `${field.name}-hint`;

                return (
                  <FormField
                    key={field.name}
                    id={field.name}
                    label={field.label}
                    unit={field.unit}
                    hint={field.hint}
                    error={fieldError}
                  >
                    <input
                      id={field.name}
                      type="number"
                      step={field.step}
                      aria-invalid={Boolean(fieldError)}
                      aria-describedby={describedBy}
                      {...register(field.name, { valueAsNumber: true })}
                      className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-charcoal transition-colors ${
                        fieldError
                          ? "border-red-500 focus:outline-red-600"
                          : "border-[#dce4da] focus:border-emerald"
                      }`}
                    />
                  </FormField>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting || isLoading}
              >
                <Sprout className="h-4 w-4" aria-hidden="true" />
                {isSubmitting || isLoading
                  ? "Scoring crops..."
                  : "Get recommendations"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                disabled={isSubmitting || isLoading}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </Button>
            </div>
          </form>
        </GlassCard>

        {/* Right: Results & Factor Influence Chart */}
        <div className="space-y-6 lg:col-span-7">
          <GlassCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-forest">
                Top 3 Candidate Crops
              </h2>
              <Badge tone="lime">Rule-based demo - not a trained model</Badge>
            </div>

            <div className="mt-5">
              {isLoading ? (
                <div className="space-y-4" aria-busy="true">
                  <Skeleton className="h-24 w-full rounded-2xl" />
                  <Skeleton className="h-24 w-full rounded-2xl" />
                  <Skeleton className="h-64 w-full rounded-2xl" />
                </div>
              ) : submitError ? (
                <ErrorState
                  message={submitError}
                  onRetry={() =>
                    lastSubmitted ? runRecommendation(lastSubmitted) : undefined
                  }
                />
              ) : response ? (
                <div className="space-y-6">
                  <p className="text-xs text-[#526158]">
                    {response.explanation}
                  </p>

                  <div className="grid gap-4 sm:grid-cols-3">
                    {response.recommendations.map((rec, index) => {
                      const isSelected = index === selectedCropIndex;
                      return (
                        <button
                          key={rec.crop}
                          type="button"
                          onClick={() => setSelectedCropIndex(index)}
                          aria-pressed={isSelected}
                          className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                            isSelected
                              ? "border-emerald bg-emerald/8 shadow-sm"
                              : "border-[#dce4da] bg-offwhite/60 hover:border-emerald/50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#526158]">
                              Rank #{index + 1}
                            </span>
                            <Badge tone={index === 0 ? "lime" : "emerald"}>
                              {rec.suitabilityScore}/100
                            </Badge>
                          </div>
                          <h3 className="mt-2 text-lg font-bold text-forest">
                            {rec.crop}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#435249]">
                            {rec.reason}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {activeCrop ? (
                    <div className="rounded-2xl border border-[#dce4da] bg-offwhite/60 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-base font-bold text-forest">
                            Factor Influence Breakdown — {activeCrop.crop}
                          </h3>
                          <p className="text-xs text-[#526158]">
                            Per-input alignment score (0–100) from the
                            rule-based scoring engine
                          </p>
                        </div>
                        <Badge tone="neutral">
                          Overall {activeCrop.suitabilityScore}/100
                        </Badge>
                      </div>

                      <div className="mt-4 h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={activeCrop.factors}
                            margin={{ top: 10, right: 16, left: -12, bottom: 8 }}
                          >
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#dce4da"
                              vertical={false}
                            />
                            <XAxis
                              dataKey="factor"
                              tick={{ fill: "#1F2622", fontSize: 12 }}
                              axisLine={{ stroke: "#dce4da" }}
                            />
                            <YAxis
                              domain={[0, 100]}
                              tick={{ fill: "#526158", fontSize: 12 }}
                              axisLine={{ stroke: "#dce4da" }}
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "#ffffff",
                                borderColor: "#dce4da",
                                borderRadius: "12px",
                                fontSize: "12px",
                              }}
                            />
                            <Bar
                              dataKey="score"
                              name="Alignment Score"
                              radius={[8, 8, 0, 0]}
                              animationDuration={800}
                            >
                              {activeCrop.factors.map((entry) => (
                                <Cell
                                  key={entry.factor}
                                  fill={
                                    entry.score >= 85
                                      ? "#059669"
                                      : entry.score >= 55
                                      ? "#A3E635"
                                      : "#D97706"
                                  }
                                />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <EmptyState
                  title="Enter soil and weather parameters"
                  description="Fill out the form or click 'Load sample values', then submit to view the top three crop matches and factor influences."
                />
              )}
            </div>
          </GlassCard>
        </div>
      </div>
    </Container>
  );
}
