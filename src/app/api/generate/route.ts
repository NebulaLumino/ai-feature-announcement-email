import { NextRequest, NextResponse } from "next/server";
import { generateFeatureEmail } from "@/lib/deepseek";

export async function POST(req: NextRequest) {
  try {
    const { featureName, whatItDoes, whyItMatters, howToUse, hasScreenshots } = await req.json();
    if (!featureName) return NextResponse.json({ error: "Feature name is required." }, { status: 400 });
    const result = await generateFeatureEmail({
      featureName, whatItDoes: whatItDoes || "Not specified",
      whyItMatters: whyItMatters || "Not specified",
      howToUse: howToUse || "Not specified",
      hasScreenshots: hasScreenshots || "No",
    });
    return NextResponse.json({ result });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Failed" }, { status: 500 });
  }
}
