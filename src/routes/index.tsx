import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SMASHDOWN - Voxel Demolition" },
      { name: "description", content: "Smash Wen's House to pieces in a first-person voxel demolition sandbox, right in your browser." },
    ],
  }),
  component: Index,
});

// The original game ships as a self-contained page (public/smashdown.html), embedded unchanged.
function Index() {
  return (
    <iframe
      src="/smashdown.html"
      title="SMASHDOWN"
      className="fixed inset-0 h-full w-full border-0"
      allow="fullscreen; pointer-lock; autoplay"
    />
  );
}
