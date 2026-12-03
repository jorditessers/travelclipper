import { createFileRoute } from "@tanstack/react-router";
import { AccommodationWizard } from "@/components/accommodations/AccommodationWizard";

export const Route = createFileRoute("/_authenticated/accommodation/accommodations/new")({
  head: () => ({
    meta: [
      { title: "Add accommodation — Holiday Clippers" },
      { name: "description", content: "Add a stay to make it available to clippers." },
      { property: "og:title", content: "Add accommodation — Holiday Clippers" },
      { property: "og:description", content: "Add a stay to make it available to clippers." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <AccommodationWizard />,
});
