import React from "react";
import FlowchartRenderer from "../../components/FlowchartRenderer";
import { FLOWCHARTS } from "../../flowcharts/registry";
import { notFound } from "next/navigation";

type Params = {
  slug: string;
};

export default async function FlowchartPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;

  const entry = FLOWCHARTS.find((x) => x.slug === slug);
  if (!entry) return notFound();

  const fc = entry.flowchart;

  return (
    <FlowchartRenderer
      title={fc.title}
      steps={fc.steps}
      lastUpdated={fc.lastUpdated}
      sources={fc.sources}
      order={fc.order}
      scope={fc.scope}
      exclusions={fc.exclusions}
      reportEmail="YOUR_EMAIL_HERE"
      backHref="/"
    />
  );
}




