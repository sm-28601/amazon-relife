"use client";

import { products } from "@/data/products";
import { useParams, useRouter } from "next/navigation";
import { Camera, Video, CheckCircle, Leaf, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function VerifyPage() {
  const params = useParams();
  const router = useRouter();
  const product = products.find((p) => p.id === params.id);
  const [uploads, setUploads] = useState({
    front: false,
    back: false,
    side: false,
    video: false,
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  if (!product) {
    return (
      <div className="max-w-[1500px] mx-auto px-4 py-8">
        <p className="text-lg">Product not found.</p>
        <Link href="/orders" className="text-[#007185] hover:underline">
          Back to Orders
        </Link>
      </div>
    );
  }

  const allUploaded = Object.values(uploads).every(Boolean);

  const handleUpload = (type: keyof typeof uploads) => {
    setUploads((prev) => ({ ...prev, [type]: true }));
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis delay
    setTimeout(() => {
      router.push(`/return/${product.id}/result`);
    }, 2500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-6 text-sm">
        <span className="text-green-600 font-medium">✓ Reason Selected</span>
        <span className="text-gray-300">→</span>
        <span className="text-[#007185] font-bold">Image Verification</span>
        <span className="text-gray-300">→</span>
        <span className="text-gray-400">AI Inspection</span>
        <span className="text-gray-300">→</span>
        <span className="text-gray-400">Decision</span>
      </div>

      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
          <Camera className="w-5 h-5 text-[#007185]" />
          AI Verification — Upload Photos & Video
        </h2>
        <p className="text-sm text-gray-600">
          Our AI (powered by AWS Rekognition) needs images of your item to assess
          condition. This enables instant ReHome matching.
        </p>
      </div>

      {/* Upload Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {(["front", "back", "side", "video"] as const).map((type) => (
          <button
            key={type}
            onClick={() => handleUpload(type)}
            disabled={uploads[type]}
            className={`relative p-6 rounded-lg border-2 border-dashed transition-colors flex flex-col items-center gap-2 ${
              uploads[type]
                ? "border-green-300 bg-green-50"
                : "border-gray-300 hover:border-[#007185] hover:bg-[#f0f8ff]"
            }`}
          >
            {uploads[type] ? (
              <CheckCircle className="w-8 h-8 text-green-500" />
            ) : type === "video" ? (
              <Video className="w-8 h-8 text-gray-400" />
            ) : (
              <Camera className="w-8 h-8 text-gray-400" />
            )}
            <span className="text-sm font-medium capitalize">
              {type === "video" ? "Short Video" : `${type} View`}
            </span>
            {uploads[type] && (
              <span className="text-xs text-green-600">Uploaded ✓</span>
            )}
          </button>
        ))}
      </div>

      {/* Analyze Button */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {isAnalyzing ? (
          <div className="flex flex-col items-center gap-3 py-4">
            <Loader2 className="w-10 h-10 text-[#007185] animate-spin" />
            <p className="font-medium text-[#007185]">
              AI is analyzing your item...
            </p>
            <p className="text-xs text-gray-500">
              Running AWS Rekognition + Amazon Bedrock analysis
            </p>
          </div>
        ) : (
          <>
            <button
              onClick={handleAnalyze}
              disabled={!allUploaded}
              className={`w-full py-3 rounded-full font-medium text-sm ${
                allUploaded
                  ? "bg-[#ffd814] hover:bg-[#f7ca00] text-[#0f1111]"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {allUploaded
                ? "Start AI Inspection"
                : "Upload all images to continue"}
            </button>
            <div className="flex items-center gap-2 text-xs text-green-700 mt-3">
              <Leaf className="w-4 h-4" />
              <span>
                Your images are analyzed on-device and via secure AWS endpoints.
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
