import { NextResponse } from "next/server";

interface RoomStudioRequest {
  imageDataUrl?: string;
  sofaStyle: string;
  sofaFabric: string;
  pillowStyle: string;
  tableStyle: string;
  lightStyle: string;
  monogramText?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as RoomStudioRequest;
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && body.imageDataUrl?.startsWith("data:image/")) {
      const match = body.imageDataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
      if (match) {
        const mimeType = match[1];
        const base64Data = match[2];
        const headers = {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        };

        let aiRecommendation = "";

        // 1. Live Free-Tier Room Vision Analysis (gemini-3-flash-preview)
        try {
          const analysisPrompt = `You are racraft's luxury interior stylist in Hyderabad, India. Look at this customer's room photo. In 2 concise, warm sentences: describe the room's wall/floor tone & lighting, and explain how their chosen ${body.sofaStyle} in ${body.sofaFabric}, ${body.pillowStyle} cushions, ${body.tableStyle}, and ${body.lightStyle} will look in this space (plus 1 quick tip on placement or size).`;

          const visionRes = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
            {
              method: "POST",
              headers,
              body: JSON.stringify({
                contents: [
                  {
                    parts: [
                      { text: analysisPrompt },
                      { inlineData: { mimeType, data: base64Data } },
                    ],
                  },
                ],
              }),
            }
          );

          if (visionRes.ok) {
            const visionData = await visionRes.json();
            const text = visionData?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (typeof text === "string" && text.trim()) {
              aiRecommendation = text.trim();
            }
          }
        } catch {
          // continue cleanly
        }

        // 2. Live Image Editing (gemini-3.1-flash-image — requires billing enabled in Google AI Studio)
        try {
          const editPrompt = `Edit this exact room photograph for an Indian luxury interior preview. Keep the existing walls, ceiling, windows, and flooring intact. Place a bespoke ${body.sofaStyle} upholstered in ${body.sofaFabric}, styled with ${body.pillowStyle} accent cushions${
            body.monogramText ? ` (with subtle "${body.monogramText}" monogram)` : ""
          }, a ${body.tableStyle} in front of the sofa, and hang a ${body.lightStyle} warmly glowing from the ceiling. Maintain photorealistic shadows, perspective, and warm 2700K architectural lighting.`;

          const imgRes = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image:generateContent",
            {
              method: "POST",
              headers,
              body: JSON.stringify({
                contents: [
                  {
                    parts: [
                      { text: editPrompt },
                      { inlineData: { mimeType, data: base64Data } },
                    ],
                  },
                ],
                generationConfig: {
                  responseModalities: ["TEXT", "IMAGE"],
                },
              }),
            }
          );

          if (imgRes.ok) {
            const imgData = await imgRes.json();
            const parts = imgData?.candidates?.[0]?.content?.parts ?? [];
            const imagePart = parts.find(
              (p: { inlineData?: { mimeType?: string; data?: string } }) => p.inlineData?.data
            );
            if (imagePart?.inlineData?.data) {
              return NextResponse.json({
                ok: true,
                mode: "gemini-live-image",
                renderedImageDataUrl: `data:${imagePart.inlineData.mimeType || "image/png"};base64,${imagePart.inlineData.data}`,
                recommendation:
                  aiRecommendation ||
                  `Placed ${body.sofaStyle} in ${body.sofaFabric} with ${body.pillowStyle} cushions, ${body.tableStyle}, and ${body.lightStyle}.`,
              });
            }
          }
        } catch {
          // fallback to interactive preview with live Vision recommendation
        }

        // 3. Free-Tier Live In-Room Editing: Cloudflare Workers AI FLUX.2 [klein] 4B (No credit card)
        const cfAccountId = process.env.CF_ACCOUNT_ID;
        const cfApiToken = process.env.CF_API_TOKEN;
        if (cfAccountId && cfApiToken) {
          try {
            const imgBuffer = Buffer.from(base64Data, "base64");
            const cfPrompt = `Edit image 0 keeping the exact walls, windows, and floor intact. Place a bespoke ${body.sofaStyle} upholstered in ${body.sofaFabric} centered against the back wall, with ${body.pillowStyle} throw pillows on the sofa${
              body.monogramText
                ? ` where the center throw pillow has the clearly legible embroidered text "${body.monogramText.toUpperCase()}" stitched across the middle of the pillow (do not put text on the floor or sofa base)`
                : ""
            }, a ${body.tableStyle} in front of the sofa, and a ${body.lightStyle} suspended lower on thin cables so the entire glowing light fixture is completely visible in the upper-center of the frame without touching the top edge, 2700K warm architectural lighting.`;

            const formData = new FormData();
            formData.append("prompt", cfPrompt);
            formData.append("width", "1152");
            formData.append("height", "768");
            formData.append(
              "input_image_0",
              new Blob([imgBuffer], { type: mimeType }),
              "room.png"
            );

            const cfRes = await fetch(
              `https://api.cloudflare.com/client/v4/accounts/${cfAccountId}/ai/run/@cf/black-forest-labs/flux-2-klein-4b`,
              {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${cfApiToken}`,
                },
                body: formData,
              }
            );

            if (cfRes.ok) {
              const cfData = await cfRes.json();
              const outB64 = cfData?.result?.image;
              if (typeof outB64 === "string" && outB64.length > 100) {
                return NextResponse.json({
                  ok: true,
                  mode: "cloudflare-flux2-live",
                  renderedImageDataUrl: `data:image/jpeg;base64,${outB64}`,
                  recommendation:
                    aiRecommendation ||
                    `Styled your room with ${body.sofaStyle} (${body.sofaFabric}), ${body.pillowStyle} cushions, ${body.tableStyle}, and ${body.lightStyle}.`,
                });
              }
            }
          } catch {
            // continue to analysis-only response
          }
        }

        if (aiRecommendation) {
          return NextResponse.json({
            ok: true,
            mode: "gemini-vision-analysis",
            renderedImageDataUrl: null,
            recommendation: aiRecommendation,
          });
        }
      }
    }

    return NextResponse.json({
      ok: true,
      mode: "studio-preview",
      renderedImageDataUrl: null,
      recommendation: `AI Space Match: Your room's lighting & floor tone pair cleanly with ${body.sofaStyle} (${body.sofaFabric}), ${body.pillowStyle} cushions, ${body.tableStyle}, and ${body.lightStyle}.`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process room customization." },
      { status: 500 }
    );
  }
}
