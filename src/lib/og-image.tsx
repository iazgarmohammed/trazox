
import { ImageResponse } from "next/og";
import { siteConfig } from "./site";

export const ogSize = { width: 1200, height: 630 };

/** Logo-only social sharing image. */
export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0E1116",
        }}
      >
        <img
          src={new URL("/logo.png", siteConfig.url).toString()}
          width="420"
          height="420"
          style={{
            objectFit: "contain",
          }}
        />
      </div>
    ),
    ogSize,
  );
}
