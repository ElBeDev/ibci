import { ImageResponse } from "next/og";
import { BUSINESS } from "@/lib/site-data";

export const alt = `${BUSINESS.legalName} | Tax & Accounting Services Atlanta GA`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(180deg, #1b3a2c 0%, #0d1d16 100%)",
          color: "#fbfbf8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#d4f068",
              color: "#0d1d16",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            IBC
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 26, fontWeight: 700 }}>International Business</span>
            <span style={{ fontSize: 18, opacity: 0.7 }}>Communications, Inc.</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, maxWidth: 900 }}>
            {BUSINESS.legalName}
          </span>
          <span style={{ fontSize: 26, opacity: 0.75 }}>
            Tax and accounting services in Atlanta, Georgia. Established{" "}
            {BUSINESS.foundedYear}.
          </span>
        </div>
      </div>
    ),
    size
  );
}
