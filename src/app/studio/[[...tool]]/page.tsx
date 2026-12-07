import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export const metadata: Metadata = {
  title: "Sanity Studio | pavandev.in",
  robots: {
    index: false,
    follow: false,
  },
};

async function StudioLoader() {
  await connection();
  return <NextStudio config={config} />;
}

export default function StudioPage() {
  return (
    <Suspense fallback={null}>
      <StudioLoader />
    </Suspense>
  );
}
