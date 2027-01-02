import { NextResponse } from "next/server";
import {
  findCatalogProductBySlugOrModel,
  generateProfileDxf,
  normalizeDxfShape,
  type DxfUnit,
} from "@/lib/cadDxf";

const DIM_PARAM_KEYS = ["H", "h", "B", "b", "tf", "tw", "t", "a", "D", "d", "OD", "od", "width", "depth", "wall"];

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const unit: DxfUnit = params.get("unit")?.toLowerCase() === "in" ? "in" : "mm";
  const slugParam = params.get("slug")?.trim() || params.get("model")?.trim() || "";
  const shapeParam = params.get("shape");

  try {
    if (slugParam) {
      const found = findCatalogProductBySlugOrModel(slugParam);
      if (!found) {
        return NextResponse.json(
          { ok: false, error: `Unknown F1 Composite catalog profile "${slugParam}".` },
          { status: 404, headers: { "Access-Control-Allow-Origin": "*", "X-Robots-Tag": "noindex" } },
        );
      }
      const generated = generateProfileDxf({ slug: found.slug, unit });
      return new Response(generated.dxf, {
        status: 200,
        headers: {
          "Content-Type": "application/dxf; charset=ascii",
          "Content-Disposition": `attachment; filename="${generated.filename}"`,
          "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
          "Access-Control-Allow-Origin": "*",
          "X-Robots-Tag": "noindex, follow",
        },
      });
    }

    const shape = normalizeDxfShape(shapeParam);
    if (!shape) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Provide `?slug=<catalog-slug>` (e.g. `?slug=i-200x100x10`) or `?shape=<i_beam|channel|angle|shs|rhs|tube|rod|flat>&unit=<mm|in>&H=...`.",
        },
        { status: 400, headers: { "Access-Control-Allow-Origin": "*", "X-Robots-Tag": "noindex" } },
      );
    }

    const dims: Record<string, number> = {};
    for (const key of DIM_PARAM_KEYS) {
      const raw = params.get(key);
      if (raw !== null && raw.trim() !== "") {
        const val = Number(raw);
        if (Number.isFinite(val)) dims[key] = val;
      }
    }

    const generated = generateProfileDxf({ shape, dims, unit });
    return new Response(generated.dxf, {
      status: 200,
      headers: {
        "Content-Type": "application/dxf; charset=ascii",
        "Content-Disposition": `attachment; filename="${generated.filename}"`,
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
        "Access-Control-Allow-Origin": "*",
        "X-Robots-Tag": "noindex, follow",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to generate DXF." },
      { status: 400, headers: { "Access-Control-Allow-Origin": "*", "X-Robots-Tag": "noindex" } },
    );
  }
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
