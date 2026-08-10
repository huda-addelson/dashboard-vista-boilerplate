import { ComponentPreview } from "@/components/common/component-preview";
import { SectionHeading } from "@/components/common/section-heading";
import { Eyebrow, Heading, InlineCode, Text } from "@/components/ui/typography";
import { colorTokens } from "../data/showcase-data";

export function FoundationsView() {
  return (
    <section id="foundations" className="section-anchor space-y-6" aria-labelledby="foundations-title">
      <SectionHeading
        id="foundations-title"
        index="01 · Foundations"
        title="A visual system with a point of view"
        description="Semantic colors, deliberate type contrast, and a compact spatial rhythm create one coherent starting language."
      />

      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <ComponentPreview title="Typography" description="Reusable semantic components powered by Manrope." code="<Heading /> · <Text />" contentClassName="space-y-7">
          <div className="border-b pb-6">
            <div className="flex items-center justify-between gap-4">
              <Eyebrow as="span" tone="subtle">Heading · display</Eyebrow>
              <Text as="span" size="xs" tone="muted">Semibold</Text>
            </div>
            <Heading level={3} size="display" className="mt-3">Make the complex clear.</Heading>
          </div>
          <div className="border-b pb-6">
            <div className="flex items-center justify-between gap-4">
              <Eyebrow as="span" tone="subtle">Heading · h1</Eyebrow>
              <Text as="span" size="xs" tone="muted">Brand / medium</Text>
            </div>
            <Heading level={3} size="h1" tone="brand" weight="medium" className="mt-3">Built for momentum.</Heading>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Eyebrow as="span" tone="subtle">Heading · h3</Eyebrow>
              <Heading level={3} size="h3" className="mt-2">Section heading</Heading>
            </div>
            <div>
              <Eyebrow as="span" tone="subtle">Text · sm</Eyebrow>
              <Text size="sm" tone="muted" className="mt-2">Body copy stays calm and readable, even when the interface gets dense.</Text>
            </div>
          </div>
          <Text as="div" size="sm" tone="muted" font="mono" className="rounded-xl bg-panel-muted p-4">
            <InlineCode className="bg-transparent p-0">const</InlineCode> foundation = <span className="text-success">&quot;ready&quot;</span>;
          </Text>
        </ComponentPreview>

        <ComponentPreview title="Semantic color" description="Tokens express intent in both theme modes." code="var(--token)">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-2">
            {colorTokens.map((token) => (
              <div key={token.name} className="overflow-hidden rounded-xl border bg-panel-muted">
                <div className={`h-16 ${token.className}`} />
                <div className="p-3">
                  <Heading level={4} size="h6">{token.name}</Heading>
                  <Text size="xs" tone="muted" font="mono" className="mt-1 text-[9px]">{token.variable}</Text>
                  <Text size="xs" tone="subtle" font="mono" className="mt-0.5 text-[9px] dark:hidden">{token.value}</Text>
                </div>
              </div>
            ))}
          </div>
        </ComponentPreview>
      </div>

      <ComponentPreview title="Radius, elevation, and spacing" description="A small set of constraints keeps surfaces related." code="rounded-control · rounded-panel">
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <Eyebrow tone="subtle">Control radius</Eyebrow>
            <div className="mt-3 h-20 rounded-control border bg-brand-soft" />
            <Text size="xs" tone="muted" className="mt-2">12px · inputs and actions</Text>
          </div>
          <div>
            <Eyebrow tone="subtle">Panel radius</Eyebrow>
            <div className="mt-3 h-20 rounded-panel border bg-panel-muted" />
            <Text size="xs" tone="muted" className="mt-2">20px · grouped surfaces</Text>
          </div>
          <div>
            <Eyebrow tone="subtle">Elevation</Eyebrow>
            <div className="mt-3 h-20 rounded-panel border bg-panel shadow-panel" />
            <Text size="xs" tone="muted" className="mt-2">Quiet layered shadow</Text>
          </div>
        </div>
      </ComponentPreview>
    </section>
  );
}
