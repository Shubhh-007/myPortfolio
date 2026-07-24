import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shubh Gupta — Full Stack Developer & Software Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Shubh Gupta — Full Stack Developer, MERN engineer, C++ programmer and DSA enthusiast building scalable, real-world software.",
      },
      { property: "og:title", content: "Shubh Gupta — Full Stack Developer" },
      {
        property: "og:description",
        content:
          "Award-winning developer portfolio: projects, DSA journey, experience, and contact for Shubh Gupta.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});