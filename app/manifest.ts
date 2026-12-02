import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aksh Thakkar — Full-Stack Developer & Co-Founder @Wizuality",
    short_name: "Aksh Thakkar",
    description:
      "Portfolio of Aksh Thakkar — Co-Founder & CTO at Wizuality, Full-Stack Engineer, AWS & ServiceNow Certified.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/favicon.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
