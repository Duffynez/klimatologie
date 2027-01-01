"use client";

import { Fragment, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { evidenceBySlug } from "../data/evidence";
import { landscapeGroups, type LandscapeGroup, type LandscapeObservation, type LandscapePoint } from "../data/landscape";
import styles from "./ObservationLandscape.module.css";

const landscapeImage = "/media/krajina-pozorovani/krajina.svg";
const measurementDrawings = "/media/krajina-pozorovani/mereni.svg";
const storageKey = "klimatologie.krajina";

type Location = { group: LandscapeGroup; observation: LandscapeObservation };
type Selection = { activeSlug: string; byGroup: Record<string, string> };

const locations = new Map<string, Location>();
const initialSelection: Selection = { activeSlug: "ustup-ledovcu", byGroup: {} };
for (const group of landscapeGroups) {
  initialSelection.byGroup[group.id] = group.initialSlug;
  for (const observation of group.observations) {
    locations.set(observation.slug, { group, observation });
  }
}

function readStorage() {
  try {
    return window.sessionStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function subscribeToStorage(notify: () => void) {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
}

function restoreSelection(saved: string | null): Selection {
  if (!saved) return initialSelection;
  try {
    const parsed = JSON.parse(saved);
    const active = locations.get(parsed?.activeSlug);
    if (!active) return initialSelection;
    const byGroup = { ...initialSelection.byGroup };
    for (const group of landscapeGroups) {
      const slug = parsed.byGroup?.[group.id];
      if (locations.get(slug)?.group === group) byGroup[group.id] = slug;
    }
    byGroup[active.group.id] = active.observation.slug;
    return { activeSlug: active.observation.slug, byGroup };
  } catch {
    return initialSelection;
  }
}

// Hlavní odkaz vede na začátek článku a nese jeho název z katalogu pozorování,
// protože krajina používá kratší lidová jména. Druhý odkaz míří rovnou na oddíl s výsledky.
function articleHref(observation: LandscapeObservation) {
  return `/pozorovani/${observation.slug}/`;
}

function articleTitle(observation: LandscapeObservation) {
  return evidenceBySlug(observation.slug)?.title ?? observation.title;
}

function resultsHref(observation: LandscapeObservation) {
  return `${articleHref(observation)}#${observation.articleSection ?? "pozorovani"}`;
}

function pointStyle([x, y]: LandscapePoint) {
  return { left: `${100 * x / 960}%`, top: `${100 * y / 342}%` };
}

// Join the pin to the nearest edge of its card, allowing for wrapped text.
function connector(pin: DOMRect, card: DOMRect, origin: DOMRect) {
  const x = pin.left + pin.width / 2 - origin.left;
  const y = pin.top + pin.height / 2 - origin.top;
  const left = card.left - origin.left, right = card.right - origin.left;
  const top = card.top - origin.top, bottom = card.bottom - origin.top;
  const edgeX = Math.max(left + 8, Math.min(x, right - 8));
  const edgeY = Math.max(top + 8, Math.min(y, bottom - 8));
  const edges = [[edgeX, top, 0, -1], [edgeX, bottom, 0, 1], [left, edgeY, -1, 0], [right, edgeY, 1, 0]];
  const distance = ([ex, ey]: number[]) => Math.hypot(ex - x, ey - y);
  const edge = edges.reduce((nearer, next) => distance(next) < distance(nearer) ? next : nearer);
  const [ex, ey, dx, dy] = edge;
  const elbow = Math.min(9, distance(edge) / 3);
  return `M${x} ${y} L${ex + dx * elbow} ${ey + dy * elbow} L${ex} ${ey}`;
}

function LandscapeMap({ shown, active, onPick, onOpenDetail }: {
  shown: Location[];
  active: Location;
  onPick: (slug: string) => void;
  onOpenDetail: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = stage.current;
    if (!element) return;
    const wires = element.querySelector<SVGSVGElement>("svg[data-connectors]")!;
    const paths = wires.querySelectorAll("path");
    const cards = element.querySelectorAll<HTMLElement>("[data-map-card]");
    const pins = element.querySelectorAll<HTMLButtonElement>("[data-main-pin]");
    function placeLines() {
      const origin = wires.getBoundingClientRect();
      cards.forEach((card, i) => {
        paths[i].setAttribute("d", connector(pins[i].getBoundingClientRect(), card.getBoundingClientRect(), origin));
      });
    }
    placeLines();
    const observer = new ResizeObserver(placeLines);
    observer.observe(element);
    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, [shown]);

  const { group, observation } = active;

  return (
    <figure aria-label="Krajina klimatických pozorování">
      <div className={styles.stage} ref={stage} id="krajina-pozorovani">
        <div className={styles.drawing}>
          <svg viewBox="0 0 960 342" role="img" aria-labelledby="popis-krajiny">
            <title id="popis-krajiny">Řez krajinou od horského ledovce přes měření v atmosféře a na souši až k otevřenému oceánu.</title>
            <image href={landscapeImage} width="960" height="342" />
            <use className={styles.highlight} href={`${landscapeImage}#ko-a-${observation.drawing}`} />
          </svg>
          <div role="group" aria-label="Místa měření v krajině">
            {shown.map(({ group: area, observation: item }) => (
              <button key={area.id} type="button" className={styles.pin} data-main-pin=""
                style={pointStyle(item.point)} aria-label={item.title} aria-pressed={item.slug === observation.slug}
                aria-controls="detail-pozorovani" onClick={() => onPick(item.slug)} />
            ))}
            {group.observations.filter(item => item.slug !== observation.slug).map(item => (
              <button key={item.slug} type="button" className={styles.minorPin} style={pointStyle(item.point)}
                aria-label={item.title} title={item.title} aria-controls="detail-pozorovani" onClick={() => onPick(item.slug)} />
            ))}
          </div>
        </div>
        <svg data-connectors="" className={styles.wires} aria-hidden="true">
          {shown.map(({ group: area }) => <path key={area.id} data-active={area.id === group.id} />)}
        </svg>
        <div role="group" aria-label="Výsledky vybraných měření">
          {shown.map(({ group: area, observation: item }) => (
            <div key={area.id} className={styles.callout} data-map-card={area.id} data-active={area.id === group.id}>
              <button type="button" aria-pressed={area.id === group.id} aria-controls="detail-pozorovani" onClick={() => onPick(item.slug)}
                aria-label={[item.metric.title, item.metric.value, item.metric.context, item.metric.period].join(". ")}>
                <span className={styles.shortName}>{area.title}</span>
                <span className={styles.metricTitle}>{item.metric.title}</span>
                <strong className={styles.metricValue}>{item.metric.value}</strong>
                <span className={styles.metricPeriod}>{item.metric.context}<br />{item.metric.period}</span>
              </button>
              {area.id === group.id && (
                <a className={styles.calloutLink} href={articleHref(item)} aria-label={`Otevřít článek: ${articleTitle(item)}`}>Otevřít článek →</a>
              )}
            </div>
          ))}
        </div>
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.chosen} data-landscape-choice={observation.slug}>
          <span className={styles.chosenMetric}>
            <b>{observation.metric.title}</b><strong>{observation.metric.value}</strong>
            <span>{observation.metric.context} · {observation.metric.period}</span>
          </span>
          <span className={styles.chosenLinks}>
            <a href={articleHref(observation)}>{`Článek: ${articleTitle(observation)} →`}</a>
            <a href="#detail-pozorovani" onClick={onOpenDetail}>Ukázat nákres měření ↓</a>
          </span>
        </span>
        <span className={styles.scope}>Kresba spojuje místa měření z různých částí světa.</span>
      </figcaption>
    </figure>
  );
}

function MeasurementDrawing({ observation }: { observation: LandscapeObservation }) {
  return (
    <figure className={styles.closeup} aria-label="Nákres vybraného pozorování">
      <div className={styles.annotations} aria-hidden="true">
        {observation.annotations.map(({ label }) => <span key={label}>{label}</span>)}
      </div>
      <svg viewBox="0 0 400 148" role="img" aria-labelledby="schema-nadpis schema-popis">
        <title id="schema-nadpis">{observation.title}</title>
        <desc id="schema-popis">{observation.imageDescription}</desc>
        <use href={`${measurementDrawings}#ko-f-${observation.drawing}`} width="400" height="148" />
        <g className={styles.guide} aria-hidden="true">
          {observation.annotations.map(({ label, point: [x, y] }, i) => (
            <Fragment key={label}>
              <path d={`M${i ? 300 : 100} 0v7L${x} ${y}`} />
              <circle cx={x} cy={y} r="3" />
            </Fragment>
          ))}
        </g>
      </svg>
    </figure>
  );
}

export function ObservationLandscape({ sourceLinks }: { sourceLinks: Record<string, ReactNode> }) {
  const saved = useSyncExternalStore(subscribeToStorage, readStorage, () => null);
  const [picked, setPicked] = useState<Selection | null>(null);
  const selection = useMemo(() => picked ?? restoreSelection(saved), [picked, saved]);
  const active = locations.get(selection.activeSlug)!;
  const { group, observation } = active;
  const shown = useMemo(() => landscapeGroups.map(area => locations.get(selection.byGroup[area.id])!), [selection]);
  const detail = useRef<HTMLElement>(null);

  function pick(slug: string) {
    const location = locations.get(slug);
    if (!location) return;
    const next = { activeSlug: slug, byGroup: { ...selection.byGroup, [location.group.id]: slug } };
    setPicked(next);
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch { /* The controls also work with in-memory state. */ }
  }

  // The link works as a plain anchor without JavaScript. With it, focus follows
  // the reader to the detail and the address keeps no fragment.
  function openDetail(event: MouseEvent<HTMLAnchorElement>) {
    const panel = detail.current;
    if (!panel) return;
    event.preventDefault();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ block: "start", behavior: still ? "instant" : "smooth" });
  }

  return (
    <section className={styles.landscape} aria-label="Klimatická pozorování">
      <div className={`section-shell ${styles.inner}`}>
        <div className={styles.intro}>
          <h1>Klima, které můžete zkoumat sami.</h1>
          <div className={styles.lead}>
            <p>
              Klimatologie.eu zpřístupňuje poznatky o klimatu i lidem bez odborného vzdělání.
              U důležitých tvrzení odkazuje na původní studie a veřejná data.
            </p>
            <a className={`action action--primary ${styles.start}`} href="/zacnete-tady/">Začněte tady →</a>
          </div>
        </div>
        <div className={styles.controls}>
          <p className={styles.hint}>Karty a značky v kresbě přepínají pozorování.</p>
          <label className={styles.picker}>
            Zobrazit v krajině
            <select value={observation.slug} onChange={event => pick(event.target.value)} aria-controls="krajina-pozorovani detail-pozorovani">
              {landscapeGroups.map(area => (
                <optgroup key={area.id} label={area.title}>
                  {area.observations.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
        </div>
        <LandscapeMap active={active} shown={shown} onPick={pick} onOpenDetail={openDetail} />
        <section id="ledovce" className={styles.explorer} aria-labelledby="vyber-pozorovani">
          <div className={styles.heading}>
            <h2 id="vyber-pozorovani">Co v krajině sledujeme?</h2>
            <a href="/pozorovani/">Všechna pozorování →</a>
          </div>
          <div className={styles.groups} role="group" aria-label="Oblast pozorování">
            {shown.map(({ group: area, observation: item }) => (
              <button key={area.id} type="button" aria-pressed={area.id === group.id} onClick={() => pick(item.slug)}
                aria-controls="nabidka-pozorovani detail-pozorovani">{area.title}</button>
            ))}
          </div>
          <div className={styles.topics} id="nabidka-pozorovani" role="group" aria-label="Pozorování v této oblasti">
            {group.observations.map(item => (
              <button key={item.slug} type="button" aria-pressed={item.slug === observation.slug}
                aria-controls="detail-pozorovani" onClick={() => pick(item.slug)}>{item.title}</button>
            ))}
          </div>
          <section id="detail-pozorovani" ref={detail} className={styles.detail} tabIndex={-1} aria-labelledby="nazev-pozorovani">
            <MeasurementDrawing observation={observation} />
            <div className={styles.copy}>
              <h3 id="nazev-pozorovani">{observation.title}</h3>
              <p>{observation.description}</p>
              <div className={styles.links}>
                <a className={styles.articleLink} href={articleHref(observation)}>{`Článek: ${articleTitle(observation)} →`}</a>
                <a href={resultsHref(observation)}>Přejít na výsledky měření</a>
                {sourceLinks[observation.slug]}
              </div>
              {observation.slug === "ustup-ledovcu" && (
                <div className={styles.related}>
                  <a href="/metody/terenni-mereni-bilance-ledovcu/#terenni-odecty">Terénní měření ledovců</a>
                  <a href="/mechanismy/hmotnostni-bilance-horskych-ledovcu/">Proč ledovce ztrácejí hmotu</a>
                </div>
              )}
            </div>
          </section>
          <span className={styles.announcement} role="status">{observation.title}. {observation.description}</span>
        </section>
      </div>
    </section>
  );
}
