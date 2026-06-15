"use client";

import { useState, useCallback } from "react";
import {
  Package,
  RotateCcw,
  X,
  Camera,
  Video,
  Upload,
  CheckCircle,
  Loader2,
  Shield,
  Zap,
  Leaf,
  Star,
  ArrowRight,
  Cpu,
  Eye,
  Brain,
} from "lucide-react";

type Step = "orders" | "reason" | "upload" | "analyzing" | "result";

interface UploadSlot {
  id: string;
  label: string;
  type: "photo" | "video";
  uploaded: boolean;
  dragOver: boolean;
}

export default function RelifeReturnFlow() {
  const [step, setStep] = useState<Step>("orders");
  const [selectedReason, setSelectedReason] = useState("");
  const [uploads, setUploads] = useState<UploadSlot[]>([
    { id: "front", label: "Front View", type: "photo", uploaded: false, dragOver: false },
    { id: "back", label: "Back View", type: "photo", uploaded: false, dragOver: false },
    { id: "side", label: "Side View", type: "photo", uploaded: false, dragOver: false },
    { id: "video", label: "Short Video", type: "video", uploaded: false, dragOver: false },
  ]);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisStage, setAnalysisStage] = useState("");

  const reasons = [
    "Didn't like the product",
    "Found better alternative",
    "No longer needed",
    "Item arrived damaged",
    "Product doesn't match description",
    "Bought by mistake",
  ];

  const handleReasonSelect = (reason: string) => {
    setSelectedReason(reason);
  };

  const handleReasonContinue = () => {
    if (selectedReason) setStep("upload");
  };

  const handleDragOver = useCallback((e: React.DragEvent, slotId: string) => {
    e.preventDefault();
    setUploads((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, dragOver: true } : s))
    );
  }, []);

  const handleDragLeave = useCallback((slotId: string) => {
    setUploads((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, dragOver: false } : s))
    );
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, slotId: string) => {
    e.preventDefault();
    setUploads((prev) =>
      prev.map((s) =>
        s.id === slotId ? { ...s, uploaded: true, dragOver: false } : s
      )
    );
  }, []);

  const handleClick = useCallback((slotId: string) => {
    setUploads((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, uploaded: true } : s))
    );
  }, []);

  const allUploaded = uploads.every((u) => u.uploaded);

  const startAnalysis = () => {
    setStep("analyzing");
    setAnalysisProgress(0);

    const stages = [
      { text: "Uploading images to secure AWS endpoint...", progress: 15 },
      { text: "AWS Rekognition: Detecting product features...", progress: 35 },
      { text: "AWS Rekognition: Analyzing surface condition...", progress: 55 },
      { text: "Amazon Bedrock: Running decision model...", progress: 75 },
      { text: "Amazon Bedrock: Computing condition score...", progress: 90 },
      { text: "Generating ReLife eligibility report...", progress: 100 },
    ];

    stages.forEach((stage, i) => {
      setTimeout(() => {
        setAnalysisStage(stage.text);
        setAnalysisProgress(stage.progress);
        if (i === stages.length - 1) {
          setTimeout(() => setStep("result"), 800);
        }
      }, (i + 1) * 700);
    });
  };

  // ─── ORDERS VIEW ───
  if (step === "orders") {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-[#0f1111] mb-6">Your Orders</h1>
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
          {/* Order Header */}
          <div className="bg-[#f0f2f2] px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-sm border-b">
            <div className="flex gap-8">
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Order Placed</p>
                <p className="text-[#0f1111]">November 15, 2024</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Total</p>
                <p className="text-[#0f1111]">$348.00</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Ship To</p>
                <p className="text-[#007185]">John Doe</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">ORDER # 113-9847562-7284633</p>
          </div>

          {/* Order Body */}
          <div className="p-5">
            <p className="text-sm font-bold text-green-700 mb-3">
              Delivered November 18, 2024
            </p>
            <div className="flex flex-col md:flex-row gap-5">
              <img
                src="https://picsum.photos/seed/headphones/400/400"
                alt="Sony WH-1000XM5"
                className="w-28 h-28 object-contain rounded-lg border border-gray-100"
              />
              <div className="flex-1">
                <h3 className="text-[#0f1111] font-medium mb-1">
                  Sony WH-1000XM5 Wireless Noise Cancelling Headphones
                </h3>
                <div className="flex items-center gap-1 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < 5 ? "fill-[#ffa41c] text-[#ffa41c]" : "text-gray-300"}`} />
                  ))}
                  <span className="text-xs text-[#007185] ml-1">12,453 ratings</span>
                </div>
                <p className="text-sm text-gray-600">Color: Black | Purchased: 1</p>
              </div>

              <div className="flex flex-col gap-2 min-w-[200px]">
                <button className="flex items-center justify-center gap-2 bg-[#f0f2f2] hover:bg-[#e3e6e6] border border-gray-300 text-sm py-2 px-4 rounded-lg transition-colors">
                  <Package className="w-4 h-4" />
                  View Item
                </button>
                <button
                  onClick={() => setStep("reason")}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-all shadow-sm hover:shadow-md"
                >
                  <RotateCcw className="w-4 h-4" />
                  Return Item (ReLife)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ReLife Info */}
        <div className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
          <Leaf className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-green-800">Amazon ReLife Returns</p>
            <p className="text-xs text-green-700 mt-0.5">
              Instead of shipping back to a warehouse, ReLife uses AI to verify your item
              and instantly match it with a nearby buyer — saving time, cost, and CO₂ emissions.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ─── REASON MODAL ───
  if (step === "reason") {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-5 border-b">
            <div className="flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-[#007185]" />
              <h2 className="text-lg font-bold text-[#0f1111]">Select Return Reason</h2>
            </div>
            <button
              onClick={() => setStep("orders")}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Product Summary */}
          <div className="px-5 py-3 bg-[#f7fafe] border-b flex items-center gap-3">
            <img
              src="https://picsum.photos/seed/headphones/400/400"
              alt="Sony WH-1000XM5"
              className="w-12 h-12 object-contain rounded"
            />
            <div>
              <p className="text-sm font-medium text-[#0f1111] line-clamp-1">
                Sony WH-1000XM5 Wireless Noise Cancelling Headphones
              </p>
              <p className="text-xs text-gray-500">Order # 113-9847562-7284633</p>
            </div>
          </div>

          {/* Reasons */}
          <div className="p-5">
            <p className="text-sm text-gray-600 mb-3">Why are you returning this item?</p>
            <div className="space-y-2">
              {reasons.map((reason) => (
                <button
                  key={reason}
                  onClick={() => handleReasonSelect(reason)}
                  className={`w-full text-left flex items-center justify-between p-3 rounded-lg border transition-all ${
                    selectedReason === reason
                      ? "border-[#007185] bg-[#f0f8ff] ring-1 ring-[#007185]"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <span className="text-sm text-[#0f1111]">{reason}</span>
                  {selectedReason === reason && (
                    <CheckCircle className="w-5 h-5 text-[#007185]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-5 border-t bg-gray-50 flex items-center justify-between">
            <button
              onClick={() => setStep("orders")}
              className="text-sm text-[#007185] hover:underline"
            >
              Cancel
            </button>
            <button
              onClick={handleReasonContinue}
              disabled={!selectedReason}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                selectedReason
                  ? "bg-[#ffd814] hover:bg-[#f7ca00] text-[#0f1111] shadow-sm"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Continue to Verification
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── UPLOAD VIEW ───
  if (step === "upload") {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-8 text-sm">
          <span className="flex items-center gap-1 text-green-600 font-medium">
            <CheckCircle className="w-4 h-4" /> Reason
          </span>
          <span className="text-gray-300">→</span>
          <span className="text-[#007185] font-bold flex items-center gap-1">
            <Camera className="w-4 h-4" /> Upload & Verify
          </span>
          <span className="text-gray-300">→</span>
          <span className="text-gray-400">AI Inspection</span>
          <span className="text-gray-300">→</span>
          <span className="text-gray-400">Result</span>
        </div>

        {/* Header Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#f0f8ff] rounded-full flex items-center justify-center shrink-0">
              <Eye className="w-5 h-5 text-[#007185]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0f1111] mb-1">
                AI Verification — Upload Photos & Video
              </h2>
              <p className="text-sm text-gray-600">
                Drag and drop or click to upload. Our AI (AWS Rekognition) needs clear images
                of your item to assess its condition for ReLife matching.
              </p>
            </div>
          </div>
        </div>

        {/* Upload Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {uploads.map((slot) => (
            <div
              key={slot.id}
              onDragOver={(e) => handleDragOver(e, slot.id)}
              onDragLeave={() => handleDragLeave(slot.id)}
              onDrop={(e) => handleDrop(e, slot.id)}
              onClick={() => handleClick(slot.id)}
              className={`relative cursor-pointer rounded-xl border-2 border-dashed p-8 flex flex-col items-center gap-3 transition-all ${
                slot.uploaded
                  ? "border-green-300 bg-green-50"
                  : slot.dragOver
                  ? "border-[#007185] bg-[#f0f8ff] scale-[1.02]"
                  : "border-gray-300 hover:border-[#007185] hover:bg-[#fafcff]"
              }`}
            >
              {slot.uploaded ? (
                <>
                  <CheckCircle className="w-10 h-10 text-green-500" />
                  <span className="text-sm font-medium text-green-700">{slot.label}</span>
                  <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                    Uploaded ✓
                  </span>
                </>
              ) : (
                <>
                  {slot.type === "video" ? (
                    <Video className="w-10 h-10 text-gray-400" />
                  ) : (
                    <Camera className="w-10 h-10 text-gray-400" />
                  )}
                  <span className="text-sm font-medium text-gray-700">{slot.label}</span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Upload className="w-3 h-3" />
                    Drag & drop or click
                  </span>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Action */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <button
            onClick={startAnalysis}
            disabled={!allUploaded}
            className={`w-full py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
              allUploaded
                ? "bg-gradient-to-r from-[#ffd814] to-[#f7ca00] hover:from-[#f7ca00] hover:to-[#efc000] text-[#0f1111] shadow-sm hover:shadow-md"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            <Cpu className="w-4 h-4" />
            {allUploaded ? "Start AI Inspection" : "Upload all files to continue"}
          </button>
          <div className="flex items-center gap-2 text-xs text-green-700 mt-3 justify-center">
            <Shield className="w-3 h-3" />
            <span>Images analyzed via encrypted AWS endpoints. Never shared publicly.</span>
          </div>
        </div>
      </div>
    );
  }

  // ─── ANALYZING VIEW ───
  if (step === "analyzing") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl border border-gray-200 p-10 shadow-lg text-center">
          {/* Animated Brain */}
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 bg-[#007185]/10 rounded-full animate-ping" />
            <div className="absolute inset-2 bg-[#007185]/20 rounded-full animate-pulse" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Brain className="w-12 h-12 text-[#007185]" />
            </div>
          </div>

          <h2 className="text-xl font-bold text-[#0f1111] mb-2">
            AI Inspection in Progress
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Analyzing your Sony WH-1000XM5 with AWS Rekognition & Amazon Bedrock
          </p>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#007185] to-green-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${analysisProgress}%` }}
            />
          </div>
          <p className="text-xs text-[#007185] font-medium mb-4">
            {analysisProgress}% Complete
          </p>

          {/* Stage */}
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
            <Loader2 className="w-4 h-4 animate-spin text-[#007185]" />
            <span>{analysisStage || "Initializing..."}</span>
          </div>

          {/* Service badges */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full">
              <Eye className="w-3 h-3" /> AWS Rekognition
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full">
              <Brain className="w-3 h-3" /> Amazon Bedrock
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── RESULT VIEW ───
  if (step === "result") {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-8 text-sm">
          <span className="flex items-center gap-1 text-green-600 font-medium">
            <CheckCircle className="w-4 h-4" /> Reason
          </span>
          <span className="text-gray-300">→</span>
          <span className="flex items-center gap-1 text-green-600 font-medium">
            <CheckCircle className="w-4 h-4" /> Verified
          </span>
          <span className="text-gray-300">→</span>
          <span className="flex items-center gap-1 text-green-600 font-medium">
            <CheckCircle className="w-4 h-4" /> AI Inspected
          </span>
          <span className="text-gray-300">→</span>
          <span className="text-[#007185] font-bold flex items-center gap-1">
            <Zap className="w-4 h-4" /> Decision
          </span>
        </div>

        {/* Result Card */}
        <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 border border-green-200 rounded-xl p-6 mb-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-green-800">AI Inspection Complete</h2>
              <p className="text-sm text-green-700">
                Sony WH-1000XM5 — Analyzed in 4.2 seconds
              </p>
            </div>
          </div>

          {/* Score Cards */}
          <div className="grid grid-cols-3 gap-4 mb-5">
            <div className="bg-white rounded-xl p-4 text-center border border-green-100 shadow-sm">
              <p className="text-3xl font-bold text-[#0f1111]">95</p>
              <p className="text-xs text-gray-600 mt-1">Condition Score</p>
              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                <div className="h-full bg-green-500 rounded-full" style={{ width: "95%" }} />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center border border-green-100 shadow-sm">
              <p className="text-3xl font-bold text-[#0f1111]">A</p>
              <p className="text-xs text-gray-600 mt-1">Grade</p>
              <div className="mt-2">
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                  Excellent
                </span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center border border-green-100 shadow-sm">
              <p className="text-3xl font-bold text-[#0f1111]">97%</p>
              <p className="text-xs text-gray-600 mt-1">Confidence</p>
              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                <div className="h-full bg-[#007185] rounded-full" style={{ width: "97%" }} />
              </div>
            </div>
          </div>

          {/* Decision Banner */}
          <div className="bg-white rounded-xl p-5 border border-green-200 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="font-bold text-lg text-[#0f1111]">
                  Eligible for Instant ReHome
                </p>
                <p className="text-sm text-gray-600">
                  Your item qualifies for direct local transfer. AI found 3 interested buyers within 2 miles.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Details */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6 shadow-sm">
          <h3 className="font-bold text-[#0f1111] mb-3 text-sm uppercase tracking-wide">
            AI Analysis Breakdown
          </h3>
          <div className="space-y-3">
            {[
              { label: "Surface Condition", value: "No scratches detected", score: 98 },
              { label: "Structural Integrity", value: "Headband flex normal", score: 95 },
              { label: "Component Function", value: "All ports intact", score: 94 },
              { label: "Cosmetic Appearance", value: "Minor wear on ear cushions", score: 91 },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#0f1111]">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.value}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="h-full bg-green-500 rounded-full"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-[#0f1111] w-8">
                    {item.score}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => setStep("orders")}
            className="px-5 py-3 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Back to Orders
          </button>
          <button className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-sm font-bold py-3 rounded-full flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all">
            <Leaf className="w-4 h-4" />
            Proceed to ReHome Matching
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-3 flex items-center justify-center gap-1">
          <Shield className="w-3 h-3" />
          Powered by AWS Rekognition & Amazon Bedrock
        </p>
      </div>
    );
  }

  return null;
}
