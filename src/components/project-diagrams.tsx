import type { ReactNode } from "react";
import {
  diagrams,
  type DiagramTone,
  type ErdEntity,
  type ProjectDiagrams,
} from "@/lib/diagrams";
import type { CaseStudy } from "@/lib/content";

const toneClass: Record<DiagramTone, string> = {
  orange: "bg-orange-100 text-orange-950 border-orange-200",
  amber: "bg-amber-100 text-amber-950 border-amber-200",
  rose: "bg-rose-100 text-rose-950 border-rose-200",
  emerald: "bg-emerald-100 text-emerald-950 border-emerald-200",
  teal: "bg-teal-100 text-teal-950 border-teal-200",
  sky: "bg-sky-100 text-sky-950 border-sky-200",
  violet: "bg-violet-100 text-violet-950 border-violet-200",
  stone: "bg-stone-100 text-stone-800 border-stone-200",
};

const stroke: Record<DiagramTone, string> = {
  orange: "#ea580c",
  amber: "#d97706",
  rose: "#e11d48",
  emerald: "#059669",
  teal: "#0f766e",
  sky: "#0369a1",
  violet: "#7c3aed",
  stone: "#57534e",
};

const headerClass: Record<DiagramTone, string> = {
  orange: "bg-orange-600",
  amber: "bg-amber-600",
  rose: "bg-rose-600",
  emerald: "bg-emerald-700",
  teal: "bg-teal-700",
  sky: "bg-sky-700",
  violet: "bg-violet-700",
  stone: "bg-stone-700",
};

const ownerLabel = {
  mine: "내 작업",
  team: "팀",
  external: "외부",
} as const;

type Side = "left" | "right" | "top" | "bottom";

type Box = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  body: ReactNode;
};

type Wire = {
  from: string;
  to: string;
  color: string;
  width?: number;
  dashed?: boolean;
  label?: string;
  arrow?: boolean;
  cardinality?: boolean;
  fromSide?: Side;
  toSide?: Side;
  fromAt?: number;
  toAt?: number;
};

type Rail = {
  x: number;
  y: number;
  w: number;
  h: number;
  kicker: string;
  title: string;
};

type Canvas = {
  width: number;
  height: number;
  boxes: Box[];
  wires: Wire[];
  rails?: Rail[];
};

export function ProjectDiagrams({ slug }: { slug: CaseStudy["slug"] }) {
  const data = diagrams[slug];
  const wash = slug === "planner" ? "from-white to-orange-50/70" : "from-white to-emerald-50/70";
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold text-stone-950">구조</h2>
      <div className="mt-4 space-y-5">
        <FigureFrame kicker="01" title="유스케이스" lead={data.useCaseLead} wash={wash}>
          <WiredCanvas canvas={layoutUseCase(data)} markerId={`uc-${slug}`} />
        </FigureFrame>
        <FigureFrame kicker="02" title="시스템 아키텍처" lead={data.archLead} wash={wash}>
          <WiredCanvas canvas={layoutArchitecture(data)} markerId={`arch-${slug}`} />
        </FigureFrame>
        <FigureFrame kicker="03" title="데이터 관계" lead={data.erdLead} wash={wash}>
          <WiredCanvas canvas={layoutErd(data)} markerId={`erd-${slug}`} />
        </FigureFrame>
      </div>
    </section>
  );
}

function FigureFrame({
  kicker,
  title,
  lead,
  wash,
  children,
}: {
  kicker: string;
  title: string;
  lead: string;
  wash: string;
  children: ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
      <figcaption className="border-b border-stone-100 px-5 py-4">
        <p className="text-xs font-medium tracking-wide text-stone-500">{kicker}</p>
        <p className="mt-1 text-base font-semibold text-stone-950">{title}</p>
        <p className="mt-1 text-sm leading-6 text-stone-600">{lead}</p>
      </figcaption>
      <div className={`bg-gradient-to-br px-3 py-4 sm:px-4 ${wash}`}>{children}</div>
    </figure>
  );
}

function WiredCanvas({ canvas, markerId }: { canvas: Canvas; markerId: string }) {
  const byId = new Map(canvas.boxes.map((box) => [box.id, box]));
  return (
    <div className="overflow-x-auto">
      <p className="mb-2 text-xs text-stone-500 sm:hidden">가로로 넘기면 이어진 선까지 보입니다.</p>
      <div className="relative" style={{ width: canvas.width, height: canvas.height }}>
        <svg
          width={canvas.width}
          height={canvas.height}
          className="absolute left-0 top-0"
          style={{ fontFamily: "inherit" }}
          aria-hidden="true"
        >
          <defs>
            <marker id={markerId} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#78716c" />
            </marker>
          </defs>
          {canvas.wires.map((wire) => {
            const from = byId.get(wire.from);
            const to = byId.get(wire.to);
            if (!from || !to) return null;
            return <WirePath key={`${wire.from}-${wire.to}-${wire.label ?? ""}`} wire={wire} from={from} to={to} markerId={markerId} />;
          })}
        </svg>
        {canvas.rails?.map((rail) => (
          <div
            key={`${rail.kicker}-${rail.y}`}
            className="absolute flex flex-col justify-center"
            style={{ left: rail.x, top: rail.y, width: rail.w, height: rail.h }}
          >
            <p className="text-[10px] font-medium tracking-wide text-stone-500">{rail.kicker}</p>
            <p className="text-sm font-semibold text-stone-950">{rail.title}</p>
          </div>
        ))}
        {canvas.boxes.map((box) => (
          <div key={box.id} className="absolute" style={{ left: box.x, top: box.y, width: box.w, height: box.h }}>
            {box.body}
          </div>
        ))}
      </div>
    </div>
  );
}

function WirePath({
  wire,
  from,
  to,
  markerId,
}: {
  wire: Wire;
  from: Box;
  to: Box;
  markerId: string;
}) {
  const [fallbackFrom, fallbackTo] = chooseSides(from, to);
  const fromSide = wire.fromSide ?? fallbackFrom;
  const toSide = wire.toSide ?? fallbackTo;
  const start = point(from, fromSide, wire.fromAt ?? 0.5);
  const end = point(to, toSide, wire.toAt ?? 0.5);
  const stop = wire.cardinality ? shorten(start, end, 14) : end;
  const d = curve(start, stop, fromSide);
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={wire.color}
        strokeWidth={wire.width ?? 1.7}
        strokeDasharray={wire.dashed ? "5 4" : undefined}
        strokeLinecap="round"
        markerEnd={wire.arrow ? `url(#${markerId})` : undefined}
      />
      {wire.cardinality ? <Cardinality start={start} end={end} ux={ux} uy={uy} /> : null}
      {!wire.cardinality && !wire.arrow ? <circle cx={end.x} cy={end.y} r="3.2" fill={wire.color} /> : null}
      {wire.label ? <WireLabel start={start} end={end} label={wire.label} /> : null}
    </g>
  );
}

function Cardinality({
  start,
  end,
  ux,
  uy,
}: {
  start: { x: number; y: number };
  end: { x: number; y: number };
  ux: number;
  uy: number;
}) {
  const px = -uy;
  const py = ux;
  const foot = { x: end.x - ux * 12, y: end.y - uy * 12 };
  const spread = 7;
  const one = { x: start.x + ux * 22, y: start.y + uy * 22 - 11 };
  const many = { x: end.x - ux * 30, y: end.y - uy * 30 - 11 };
  return (
    <g fill="#44403c" stroke="#44403c" strokeWidth="1.4" strokeLinecap="round">
      <path d={`M ${end.x} ${end.y} L ${foot.x + px * spread} ${foot.y + py * spread}`} fill="none" />
      <path d={`M ${end.x} ${end.y} L ${foot.x} ${foot.y}`} fill="none" />
      <path d={`M ${end.x} ${end.y} L ${foot.x - px * spread} ${foot.y - py * spread}`} fill="none" />
      <text x={one.x} y={one.y} fontSize="11" fontWeight="700" textAnchor="middle">
        1
      </text>
      <text x={many.x} y={many.y} fontSize="11" fontWeight="700" textAnchor="middle">
        N
      </text>
    </g>
  );
}

function WireLabel({
  start,
  end,
  label,
}: {
  start: { x: number; y: number };
  end: { x: number; y: number };
  label: string;
}) {
  const vertical = Math.abs(end.y - start.y) > Math.abs(end.x - start.x);
  const width = label.length * 12 + 12;
  const mx = (start.x + end.x) / 2 + (vertical ? width / 2 + 10 : 0);
  const my = (start.y + end.y) / 2;
  return (
    <g>
      <rect x={mx - width / 2} y={my - 9} width={width} height={18} rx={9} fill="white" stroke="#e7e5e4" />
      <text x={mx} y={my + 4} fontSize="10" fontWeight="700" fill="#44403c" textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function layoutUseCase(data: ProjectDiagrams): Canvas {
  const caseW = 214;
  const caseH = 54;
  const caseGap = 16;
  const sysW = 188;
  const sysH = 62;
  const sysGap = 48;
  const actorW = 108;
  const actorH = 132;
  const casesH = data.cases.length * caseH + (data.cases.length - 1) * caseGap;
  const systemsH = data.systems.length * sysH + (data.systems.length - 1) * sysGap;
  const height = Math.max(casesH, systemsH, actorH) + 36;
  const caseX = 176;
  const sysX = 500;
  const width = sysX + sysW + 20;
  const caseY = (height - casesH) / 2;
  const sysY = (height - systemsH) / 2;
  const boxes: Box[] = [
    {
      id: data.actor,
      x: 16,
      y: (height - actorH) / 2,
      w: actorW,
      h: actorH,
      body: (
        <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-stone-200 bg-white text-center shadow-sm">
          <PersonIcon />
          <p className="text-sm font-semibold text-stone-950">{data.actor}</p>
          <p className="px-2 text-[10px] leading-4 text-stone-500">{data.actorNote}</p>
        </div>
      ),
    },
  ];
  data.cases.forEach((item, index) => {
    boxes.push({
      id: item.label,
      x: caseX,
      y: caseY + index * (caseH + caseGap),
      w: caseW,
      h: caseH,
      body: (
        <div className={`flex h-full flex-col items-center justify-center rounded-full border px-3 text-center ${toneClass[item.tone]}`}>
          <p className="text-sm font-semibold leading-4">{item.label}</p>
          <p className="mt-0.5 text-[10px] leading-3 opacity-75">{item.detail}</p>
        </div>
      ),
    });
  });
  data.systems.forEach((system, index) => {
    boxes.push({
      id: system.name,
      x: sysX,
      y: sysY + index * (sysH + sysGap),
      w: sysW,
      h: sysH,
      body: (
        <div
          className={`flex h-full flex-col justify-center rounded-2xl border bg-white px-3 ${
            system.owner === "mine" ? "border-stone-950 shadow-sm" : "border-dashed border-stone-300"
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <p className="text-sm font-semibold text-stone-950">{system.name}</p>
            <OwnerBadge owner={system.owner} />
          </div>
          <p className="text-[10px] text-stone-500">{system.note}</p>
        </div>
      ),
    });
  });
  const wires: Wire[] = [];
  for (const item of data.cases) {
    wires.push({
      from: data.actor,
      to: item.label,
      color: stroke[item.tone],
      width: 2,
      fromSide: "right",
      toSide: "left",
    });
    for (const target of item.targets) {
      wires.push({
        from: item.label,
        to: target,
        color: stroke[item.tone],
        width: 1.7,
        fromSide: "right",
        toSide: "left",
      });
    }
  }
  for (const link of data.systemLinks ?? []) {
    wires.push({
      from: link.from,
      to: link.to,
      color: "#78716c",
      width: 1.5,
      dashed: true,
      label: link.label,
      fromSide: "bottom",
      toSide: "top",
    });
  }
  return { width, height, boxes, wires };
}

function layoutArchitecture(data: ProjectDiagrams): Canvas {
  const width = 940;
  const railW = 108;
  const boxW = 176;
  const boxH = 64;
  const gapX = 16;
  const gapY = 42;
  const contentW = width - railW - 24;
  const rows = [
    {
      kicker: "시작",
      title: data.actor,
      items: [{ id: data.actor, name: data.actor, note: data.actorNote, owner: "mine" as const, actor: true }],
    },
    ...data.layers.map((layer) => ({
      kicker: layer.rail,
      title: layer.title,
      items: layer.items.map((item) => ({
        id: item.name,
        name: item.name,
        note: item.note,
        owner: item.owner,
        actor: false,
      })),
    })),
  ];
  const boxes: Box[] = [];
  const rails: Rail[] = [];
  let y = 14;
  for (const row of rows) {
    const rowW = row.items.length * boxW + (row.items.length - 1) * gapX;
    let x = railW + (contentW - rowW) / 2;
    rails.push({ x: 8, y, w: railW - 12, h: boxH, kicker: row.kicker, title: row.title });
    for (const item of row.items) {
      boxes.push({
        id: item.id,
        x,
        y,
        w: boxW,
        h: boxH,
        body: item.actor ? (
          <div className="flex h-full items-center justify-center gap-2 rounded-2xl border border-stone-950 bg-white shadow-sm">
            <PersonIcon />
            <p className="text-sm font-semibold">{item.name}</p>
          </div>
        ) : (
          <div
            className={`flex h-full flex-col justify-center overflow-hidden rounded-xl border px-2.5 ${
              item.owner === "mine" ? "border-stone-950 bg-white shadow-sm" : "border-stone-200 bg-stone-100/80"
            }`}
          >
            <p className={`line-clamp-2 text-[13px] font-semibold leading-4 ${item.owner === "mine" ? "text-stone-950" : "text-stone-700"}`}>
              {item.name}
            </p>
            <p className="mt-0.5 truncate text-[10px] text-stone-500">{item.note}</p>
          </div>
        ),
      });
      x += boxW + gapX;
    }
    y += boxH + gapY;
  }
  const wires: Wire[] = data.flows.flatMap((flow) => {
    const from = boxes.find((box) => box.id === flow.from);
    const to = boxes.find((box) => box.id === flow.to);
    if (!from || !to) return [];
    const sameRow = Math.abs(from.y - to.y) < 8;
    const toTheRight = to.x >= from.x;
    return [
      {
        from: flow.from,
        to: flow.to,
        color: "#78716c",
        width: 1.6,
        dashed: flow.dashed,
        label: flow.label,
        arrow: true,
        fromSide: sameRow ? (toTheRight ? "right" : "left") : "bottom",
        toSide: sameRow ? (toTheRight ? "left" : "right") : "top",
      } satisfies Wire,
    ];
  });
  return { width, height: y - gapY + 14, boxes, wires, rails };
}

function layoutErd(data: ProjectDiagrams): Canvas {
  const idOf = (entity: ErdEntity) => entity.table ?? entity.name;
  const heightOf = (entity: ErdEntity) => (entity.table ? 44 : 36) + entity.fields.length * 26;
  const byId = new Map(data.entities.map((entity) => [idOf(entity), entity]));
  const outgoing = new Map<string, string[]>();
  for (const link of data.links) {
    outgoing.set(link.from, [...(outgoing.get(link.from) ?? []), link.to]);
  }
  const branch = [...outgoing.entries()].find(([, children]) => children.length > 1);
  if (branch) {
    return layoutErdBranch(byId, branch[0], branch[1], heightOf);
  }
  return layoutErdChain(data, byId, heightOf, idOf);
}

function layoutErdBranch(
  byId: Map<string, ErdEntity>,
  rootId: string,
  childIds: string[],
  heightOf: (entity: ErdEntity) => number,
): Canvas {
  const root = byId.get(rootId);
  const children = childIds.map((id) => byId.get(id)).filter((entity): entity is ErdEntity => Boolean(entity));
  if (!root) return { width: 0, height: 0, boxes: [], wires: [] };
  const cardW = 246;
  const gutter = 112;
  const childGap = 22;
  const rootH = heightOf(root);
  const childH = children.map(heightOf);
  const stackH = childH.reduce((sum, height) => sum + height, 0) + childGap * (children.length - 1);
  const blockH = Math.max(rootH, stackH);
  const height = blockH + 28;
  const boxes: Box[] = [
    {
      id: rootId,
      x: 16,
      y: 14 + (blockH - rootH) / 2,
      w: cardW,
      h: rootH,
      body: <EntityCard entity={root} />,
    },
  ];
  let y = 14 + (blockH - stackH) / 2;
  children.forEach((entity, index) => {
    const id = entity.table ?? entity.name;
    boxes.push({
      id,
      x: 16 + cardW + gutter,
      y,
      w: cardW,
      h: childH[index],
      body: <EntityCard entity={entity} />,
    });
    y += childH[index] + childGap;
  });
  const wires: Wire[] = children.map((entity, index) => {
    const child = boxes[index + 1];
    const parent = boxes[0];
    const mid = child.y + child.h / 2;
    return {
      from: rootId,
      to: entity.table ?? entity.name,
      color: "#44403c",
      width: 1.6,
      cardinality: true,
      fromSide: "right" as const,
      toSide: "left" as const,
      fromAt: (mid - parent.y) / parent.h,
      toAt: 0.5,
    };
  });
  return { width: 16 + cardW + gutter + cardW + 16, height, boxes, wires };
}

function layoutErdChain(
  data: ProjectDiagrams,
  byId: Map<string, ErdEntity>,
  heightOf: (entity: ErdEntity) => number,
  idOf: (entity: ErdEntity) => string,
): Canvas {
  const pointed = new Set(data.links.map((link) => link.to));
  const start = data.entities.find((entity) => !pointed.has(idOf(entity))) ?? data.entities[0];
  const ordered: ErdEntity[] = [];
  const seen = new Set<string>();
  let cursor: ErdEntity | undefined = start;
  while (cursor && !seen.has(idOf(cursor))) {
    const current: ErdEntity = cursor;
    ordered.push(current);
    seen.add(idOf(current));
    const nextId = data.links.find((link) => link.from === idOf(current))?.to;
    cursor = nextId ? byId.get(nextId) : undefined;
  }
  const cardW = 178;
  const gutter = 72;
  const heights = ordered.map(heightOf);
  const maxH = Math.max(...heights);
  const height = maxH + 28;
  const boxes: Box[] = ordered.map((entity, index) => ({
    id: idOf(entity),
    x: 16 + index * (cardW + gutter),
    y: 14 + (maxH - heights[index]) / 2,
    w: cardW,
    h: heights[index],
    body: <EntityCard entity={entity} />,
  }));
  const wires: Wire[] = [];
  for (let index = 0; index < ordered.length - 1; index += 1) {
    wires.push({
      from: idOf(ordered[index]),
      to: idOf(ordered[index + 1]),
      color: "#44403c",
      width: 1.6,
      cardinality: true,
      fromSide: "right" as const,
      toSide: "left" as const,
    });
  }
  return { width: 16 + ordered.length * cardW + (ordered.length - 1) * gutter + 16, height, boxes, wires };
}

function EntityCard({ entity }: { entity: ErdEntity }) {
  return (
    <article className="h-full overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <header
        className={`flex flex-col justify-center px-3 text-white ${headerClass[entity.tone]}`}
        style={{ height: entity.table ? 44 : 36 }}
      >
        <p className="text-sm font-semibold leading-4">{entity.name}</p>
        {entity.table ? <p className="font-mono text-[11px] leading-4 text-white/80">{entity.table}</p> : null}
      </header>
      <ul>
        {entity.fields.map((field) => (
          <li key={field.name} className="flex h-[26px] items-center justify-between gap-2 border-t border-stone-100 px-3">
            <span className="truncate text-xs font-semibold text-stone-950">{field.name}</span>
            <span className="flex min-w-0 items-center gap-1.5">
              <span className="truncate text-[10px] text-stone-500">{field.label}</span>
              {field.mark ? (
                <span className="shrink-0 rounded bg-stone-950 px-1 py-0.5 font-mono text-[9px] font-semibold text-white">
                  {field.mark}
                </span>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function chooseSides(from: Box, to: Box): [Side, Side] {
  const dy = to.y + to.h / 2 - (from.y + from.h / 2);
  const dx = to.x + to.w / 2 - (from.x + from.w / 2);
  if (Math.abs(dy) <= Math.abs(dx)) {
    return dx >= 0 ? ["right", "left"] : ["left", "right"];
  }
  return dy >= 0 ? ["bottom", "top"] : ["top", "bottom"];
}

function point(box: Box, side: Side, at = 0.5) {
  const y = box.y + box.h * at;
  const x = box.x + box.w * at;
  if (side === "left") return { x: box.x, y };
  if (side === "right") return { x: box.x + box.w, y };
  if (side === "top") return { x, y: box.y };
  return { x, y: box.y + box.h };
}

function shorten(start: { x: number; y: number }, end: { x: number; y: number }, distance: number) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const len = Math.hypot(dx, dy) || 1;
  return { x: end.x - (dx / len) * distance, y: end.y - (dy / len) * distance };
}

function curve(start: { x: number; y: number }, end: { x: number; y: number }, fromSide: Side) {
  const horizontal = fromSide === "left" || fromSide === "right";
  if (horizontal && Math.abs(end.x - start.x) < 40) {
    return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
  }
  if (!horizontal && Math.abs(end.y - start.y) < 40 && Math.abs(end.x - start.x) < 10) {
    return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
  }
  if (horizontal) {
    const dx = Math.max(36, Math.abs(end.x - start.x) * 0.45);
    const dir = end.x >= start.x ? 1 : -1;
    return `M ${start.x} ${start.y} C ${start.x + dir * dx} ${start.y}, ${end.x - dir * dx} ${end.y}, ${end.x} ${end.y}`;
  }
  const dy = Math.max(16, Math.abs(end.y - start.y) * 0.45);
  const dir = end.y >= start.y ? 1 : -1;
  return `M ${start.x} ${start.y} C ${start.x} ${start.y + dir * dy}, ${end.x} ${end.y - dir * dy}, ${end.x} ${end.y}`;
}

function OwnerBadge({ owner }: { owner: "mine" | "team" | "external" }) {
  const style =
    owner === "mine"
      ? "bg-stone-950 text-white"
      : owner === "team"
        ? "bg-stone-200 text-stone-700"
        : "bg-white text-stone-600 ring-1 ring-stone-300";
  return (
    <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${style}`}>{ownerLabel[owner]}</span>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 48 48" className="size-8 shrink-0 text-stone-950" aria-hidden="true">
      <circle cx="24" cy="14" r="7" fill="currentColor" />
      <path
        d="M8 40c2.2-8 8-12 16-12s13.8 4 16 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
