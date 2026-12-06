import { ImageResponse } from "next/og";

export const alt = "Quadco Consults - Engineering & IT Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social-share image used when a page doesn't provide its own. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "linear-gradient(135deg, #022c22 0%, #064e3b 55%, #047857 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#6ee7b7",
            fontWeight: 700,
          }}
        >
          Quadco Consults Limited
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            Transforming Ideas into
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
              color: "#34d399",
            }}
          >
            Global Products.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 30,
              color: "#d1fae5",
            }}
          >
            IT consulting · Engineering · Oil &amp; gas solutions
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#a7f3d0" }}>
          Abuja, Nigeria · quadcoconsults.com
        </div>
      </div>
    ),
    size
  );
}
