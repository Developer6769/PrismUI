export type WorkbenchTab = "preview" | "code";
export type Viewport = "desktop" | "tablet" | "mobile";

export const viewportWidths: Record<Viewport, string> = { desktop: "w-full", tablet: "w-full max-w-[768px]", mobile: "w-full max-w-[390px]" };
export const viewportPx: Record<Viewport, string> = { desktop: "1440", tablet: "768", mobile: "390" };

