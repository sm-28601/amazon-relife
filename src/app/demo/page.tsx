import RelifeReturnFlow from "@/components/RelifeReturnFlow";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function DemoPage() {
  return (
    <div>
      <RelifeReturnFlow />
      <div className="max-w-4xl mx-auto px-4 pb-8">
        <Link
          href="/buyer-demo"
          className="flex items-center justify-center gap-2 bg-[#232f3e] hover:bg-[#37475a] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors w-full"
        >
          Next: See Buyer Experience (Sahil&apos;s View)
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
