import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://akshthakkar.tech/sitemap.xml",
    host: "https://akshthakkar.tech",
  };
}
