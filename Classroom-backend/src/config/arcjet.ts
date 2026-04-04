import arcjet, { shield, detectBot, slidingWindow } from "@arcjet/node";

const isDev = process.env.NODE_ENV === "development";

let aj: any = null;

if (!isDev) {
  aj = arcjet({
    key: process.env.ARCJET_KEY!,
    rules: [
      shield({ mode: "LIVE" }),
      detectBot({
        mode: "LIVE",
        allow: ["CATEGORY:SEARCH_ENGINE", "CATEGORY:PREVIEW"],
      }),
      slidingWindow({
        mode: "LIVE",
        interval: "2s",
        max: 5,
      }),
    ],
  });
}

export default aj;