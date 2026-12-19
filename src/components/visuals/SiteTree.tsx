import { Root, ViewGlyph, type DiagramProps } from "./shared";
import styles from "./SiteTree.module.css";

type Site = {
  name: string;
  via: "machine" | "direct";
  recorders: { name: string; cameras: string[] }[];
};

const SITES: Site[] = [
  { name: "Pune showroom", via: "machine", recorders: [{ name: "Recorder A", cameras: ["Front door", "Showroom floor", "Bay 2"] }] },
  {
    name: "Jaipur dock",
    via: "machine",
    recorders: [
      { name: "Recorder A", cameras: ["Gate", "Dock 1"] },
      { name: "Recorder B", cameras: ["Dock 2", "Stockroom"] },
    ],
  },
  { name: "Noida store", via: "direct", recorders: [{ name: "Recorder A", cameras: ["Entrance", "Counter"] }] },
];

const LABEL =
  "How UNOview lists your places. The central application holds one flat list of sites, for example Pune showroom, Jaipur dock and Noida store. " +
  "Each site has one or more recorders, and each camera belongs to one recorder at one site. " +
  "Each site connects in one of two ways: through a branch machine at the site, as Pune showroom and Jaipur dock do, or directly from the central network, as Noida store does. " +
  "Example: Jaipur dock has Recorder A with Gate and Dock 1, and Recorder B with Dock 2 and Stockroom.";

export function SiteTree({ surface = "light", className }: DiagramProps) {
  return (
    <Root surface={surface} className={className} label={LABEL}>
      <div className={styles.wrap}>
        <div className={styles.central}>Central application</div>
        <div className={styles.sites}>
          {SITES.map((s) => (
            <section key={s.name} className={styles.site}>
              <header className={styles.head}>
                <p className={styles.siteName}>{s.name}</p>
                <span className={styles.via}>
                  <i className={s.via === "machine" ? styles.machine : styles.direct} />
                  {s.via === "machine" ? "Through a branch machine" : "Directly from the central network"}
                </span>
              </header>
              <div className={styles.recorders}>
                {s.recorders.map((r) => (
                  <div key={r.name} className={styles.rec}>
                    <div className={styles.recName}>{r.name}</div>
                    <ul className={styles.cams}>
                      {r.cameras.map((c) => (
                        <li key={c} className={styles.cam}>
                          <ViewGlyph size={20} className={styles.glyph} />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </Root>
  );
}
export default SiteTree;
