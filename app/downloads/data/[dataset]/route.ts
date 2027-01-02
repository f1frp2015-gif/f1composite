import { NextResponse } from "next/server";
import { DATASET_FILES, datasetJsonPayload } from "@/lib/datasetFiles";

export const revalidate = 3600;

function resolveDatasetId(param: string): string | null {
  if (!param.endsWith(".json")) return null;
  const stem = param.slice(0, -5);
  const byId = DATASET_FILES.find((file) => file.id === stem);
  if (byId) return byId.id;
  const byFileStem = DATASET_FILES.find((file) => file.path.endsWith(`/${stem}.csv`));
  return byFileStem ? byFileStem.id : null;
}

export function generateStaticParams() {
  return DATASET_FILES.map((file) => ({ dataset: `${file.id}.json` }));
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ dataset: string }> },
) {
  const { dataset } = await context.params;
  const id = resolveDatasetId(dataset);
  if (!id) {
    return NextResponse.json({ error: `Unknown dataset "${dataset}".` }, { status: 404 });
  }

  return NextResponse.json(datasetJsonPayload(id), {
    headers: {
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "X-Robots-Tag": "noindex, follow",
    },
  });
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
