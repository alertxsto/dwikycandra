import { ImageResponse } from "next/og";

export const alt = "Dwiky Candra: Systems Builder and Product Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LIME = "#bef264";
const chips = ["Luminary Memory", "Luminary Space", "Candrana API"];

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#070807",
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        color: "#f8faf4",
        padding: "56px 72px",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: LIME,
          fontSize: 22,
          letterSpacing: "0.16em",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            style={{
              display: "flex",
              width: 40,
              height: 40,
              alignItems: "center",
              justifyContent: "center",
              border: `2px solid ${LIME}`,
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            DC
          </span>
          DWIKY.DEV
        </div>
        <div style={{ display: "flex", color: "#8f9a86", fontSize: 18 }}>
          Systems builder · Product engineer
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 172,
            fontWeight: 800,
            letterSpacing: "-0.06em",
            lineHeight: 0.88,
          }}
        >
          DWIKY
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 172,
            fontWeight: 800,
            letterSpacing: "-0.06em",
            lineHeight: 0.88,
            color: LIME,
          }}
        >
          CANDRA
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: 30,
            color: "#c9d1c0",
          }}
        >
          I build software that makes complex work clear.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", gap: 14 }}>
          {chips.map((chip) => (
            <div
              key={chip}
              style={{
                display: "flex",
                padding: "9px 20px",
                border: "1.5px solid rgba(190,242,100,0.55)",
                borderRadius: 999,
                color: LIME,
                fontSize: 20,
              }}
            >
              {chip}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", color: "#8f9a86", fontSize: 20, letterSpacing: "0.06em" }}>
          dwikycandra.vercel.app
        </div>
      </div>
    </div>,
    size,
  );
}
