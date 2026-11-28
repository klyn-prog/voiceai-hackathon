import { renderAppIcon } from "@/lib/app-icon";

const SIZES: Record<string, { size: number; maskable?: boolean }> = {
  "192": { size: 192 },
  "512": { size: 512 },
  "maskable-512": { size: 512, maskable: true },
};

export async function GET(_req: Request, ctx: RouteContext<"/app-icon/[size]">) {
  const { size } = await ctx.params;
  const spec = SIZES[size];
  if (!spec) return new Response("Not found", { status: 404 });
  return renderAppIcon(spec.size, { maskable: spec.maskable });
}

export function generateStaticParams() {
  return Object.keys(SIZES).map((size) => ({ size }));
}
