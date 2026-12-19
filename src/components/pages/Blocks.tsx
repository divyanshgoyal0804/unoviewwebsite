import { Container, Section, TextLink } from "@/components/ui";
import { site } from "@/content/site";
import type { Block } from "@/content/types";
import { Figure } from "./Figure";
import styles from "./Blocks.module.css";

export type BlockSurface = "light" | "haze" | "steel" | "dark";

/**
 * Chooses a surface for each block so neighbours never share one and dark
 * bands never touch. The first block follows the hero surface.
 */
export function planSurfaces(blocks: Block[], heroSurface: BlockSurface): BlockSurface[] {
  const out: BlockSurface[] = [];
  let prev: BlockSurface = heroSurface;
  for (const b of blocks) {
    const isDark = (s: BlockSurface) => s === "dark" || s === "steel";
    let s: BlockSurface;
    if (b.type === "scenario") s = isDark(prev) ? "haze" : "dark";
    else if (b.type === "visual") s = isDark(prev) ? "haze" : "steel";
    else s = isDark(prev) || prev === "haze" ? "light" : "haze";
    // Quiet blocks prefer paper when they would otherwise repeat the previous surface.
    if (s === prev) s = prev === "light" ? "haze" : "light";
    out.push(s);
    prev = s;
  }
  return out;
}

const frameSurface = (s: BlockSurface) => (s === "dark" || s === "steel" ? "dark" : "light");
const sectionSurface = (s: BlockSurface) => s;

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className={styles.paras}>
      {items.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

interface Ctx {
  surface: BlockSurface;
  index: number;
  /** Count of spreads before this one, for alternating orientation */
  spreadIndex: number;
}

export function BlockView({ block, ctx }: { block: Block; ctx: Ctx }) {
  const { surface, index } = ctx;
  const titleId = `block-${index}-title`;
  const fs = frameSurface(surface);
  const common = { surface: sectionSurface(surface), id: block.id, "aria-labelledby": "title" in block && block.title ? titleId : undefined };

  switch (block.type) {
    case "spread": {
      const flip = ctx.spreadIndex % 2 === 1;
      return (
        <Section {...common}>
          <Container>
            <div className={`${styles.spread} ${flip ? styles.flip : ""}`}>
              <div className={styles.spreadText}>
                <h2 id={titleId} className={styles.h2}>{block.title}</h2>
                <Paragraphs items={block.body} />
                {block.link ? (
                  <p className={styles.link}>
                    <TextLink href={block.link.href}>{block.link.label}</TextLink>
                  </p>
                ) : null}
              </div>
              <div className={styles.spreadVisual}>
                <Figure visual={block.visual} surface={fs} sizes="(min-width: 960px) 56vw, 92vw" />
              </div>
            </div>
          </Container>
        </Section>
      );
    }
    case "prose":
      return (
        <Section {...common}>
          <Container>
            <div className={styles.prose}>
              {block.title ? <h2 id={titleId} className={styles.h2}>{block.title}</h2> : <span />}
              <div className={styles.proseBody}>
                <Paragraphs items={block.body} />
                {block.list ? (
                  <ul className={styles.plainList}>
                    {block.list.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </Container>
        </Section>
      );
    case "rows":
      return (
        <Section {...common}>
          <Container>
            <div className={styles.rows}>
              <div className={styles.rowsHead}>
                <h2 id={titleId} className={styles.h2}>{block.title}</h2>
                {block.intro ? <p className={styles.intro}>{block.intro}</p> : null}
              </div>
              <dl className={styles.dl}>
                {block.rows.map((r, i) => (
                  <div key={i} className={styles.dlRow}>
                    <dt>{r.term}</dt>
                    <dd>{r.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </Section>
      );
    case "steps":
      return (
        <Section {...common}>
          <Container>
            <div className={styles.stepsHead}>
              <h2 id={titleId} className={styles.h2}>{block.title}</h2>
              {block.intro ? <p className={styles.intro}>{block.intro}</p> : null}
            </div>
            <ol className={styles.steps}>
              {block.steps.map((s, i) => (
                <li key={i} className={styles.step}>
                  <span className={styles.stepNo} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p className={styles.stepBody}>{s.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      );
    case "visual":
      return (
        <Section {...common}>
          <Container>
            {block.title || block.body ? (
              <div className={styles.visualHead}>
                {block.title ? <h2 id={titleId} className={styles.h2}>{block.title}</h2> : null}
                {block.body ? <p className={styles.intro}>{block.body}</p> : null}
              </div>
            ) : null}
            <div className={styles.visualWide}>
              <Figure visual={block.visual} surface={fs} size="lg" sizes="(min-width: 1440px) 1300px, 92vw" />
            </div>
          </Container>
        </Section>
      );
    case "scenario":
      return (
        <Section {...common} className={styles.scenarioSection}>
          <Container>
            <p className={styles.exampleTag}>Example</p>
            {block.visual ? (
              <div className={styles.scenarioScene}>
                <Figure visual={block.visual} surface={fs} size="lg" sizes="(min-width: 1440px) 1300px, 92vw" />
              </div>
            ) : null}
            <div className={styles.scenarioText}>
              <h2 id={titleId} className={styles.h2}>{block.title}</h2>
              <div>
                <Paragraphs items={block.body} />
                <p className={styles.exampleNote}>{site.strings.exampleNote}</p>
              </div>
            </div>
          </Container>
        </Section>
      );
    case "limits":
      return (
        <Section {...common} className={styles.limitsSection}>
          <Container>
            <div className={styles.limits}>
              <h2 id={titleId} className={styles.h2Small}>{block.title}</h2>
              <ul className={styles.limitList}>
                {block.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </Container>
        </Section>
      );
  }
}

export function Blocks({ blocks, heroSurface }: { blocks: Block[]; heroSurface: BlockSurface }) {
  const surfaces = planSurfaces(blocks, heroSurface);
  const spreadIndex = blocks.map((_, i) => blocks.slice(0, i).filter((b) => b.type === "spread").length);
  return (
    <>
      {blocks.map((block, index) => {
        const ctx = { surface: surfaces[index], index, spreadIndex: spreadIndex[index] };
        return <BlockView key={index} block={block} ctx={ctx} />;
      })}
    </>
  );
}
