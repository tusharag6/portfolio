import { ImageResponse } from "next/og";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

type RenderDarkOgOptions = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  tags?: string[];
  metaLeft: string;
  metaRight?: string;
};

export function renderDarkOgImage({
  eyebrow,
  title,
  subtitle,
  tags = [],
  metaLeft,
  metaRight = "Tushar Agrawal",
}: RenderDarkOgOptions) {
  const visibleTags = tags.slice(0, 5);
  const titleFontSize = title.length > 42 ? 48 : title.length > 26 ? 56 : 64;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          backgroundColor: "#131313",
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(239, 211, 149, 0.14), transparent)",
          color: "#f2efe8",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#f2efe8",
            }}
          >
            ta
          </div>
          {eyebrow ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "8px 18px",
                borderRadius: "999px",
                backgroundColor: "#262625",
                border: "1px solid #4b4a48",
                color: "#efd395",
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: "0.06em",
              }}
            >
              {eyebrow}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: titleFontSize,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.12,
              color: "#f2efe8",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#a4a4a4",
              lineHeight: 1.38,
            }}
          >
            {subtitle}
          </div>

          {visibleTags.length > 0 ? (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "6px",
              }}
            >
              {visibleTags.map((tag) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    padding: "6px 14px",
                    borderRadius: "6px",
                    backgroundColor: "#262625",
                    border: "1px solid #4b4a48",
                    color: "#f2efe8",
                    fontSize: 18,
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262625",
            paddingTop: "24px",
            fontSize: 21,
          }}
        >
          <span style={{ color: "#a4a4a4" }}>{metaLeft}</span>
          <span style={{ color: "#efd395", fontWeight: 500 }}>{metaRight}</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}
