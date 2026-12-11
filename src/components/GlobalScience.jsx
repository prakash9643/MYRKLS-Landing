// GlobalScience.jsx — MYRKLS "Science has no borders" section (React + Tailwind)
// Uses the `font-inter` utility from your Tailwind theme (--font-inter).
//
// Pass your dotted country maps (transparent SVG/PNG) via the `maps` prop:
//   <GlobalScience maps={{ usa: "/maps/usa.svg", india: "/maps/india.svg", uae: "/maps/uae.svg" }} />
import AnimatedWords from "./AnimatedWords";

const BLUE = "#1a9ae2";

// Geometry is drawn in the reference image's own 1600 x 900 coordinate space
const R = 130; // hex radius (center → corner)
const H = 112.58; // half height (R * √3 / 2)

const HEXES = [
	{ id: "usa", cx: 607, cy: 450, map: { w: 190, h: 120, dy: -5 } },
	{ id: "india", cx: 802, cy: 562.58, map: { w: 150, h: 155, dy: -2 } },
	{ id: "uae", cx: 997, cy: 450, map: { w: 170, h: 130, dy: 0 } },
];

const corners = ({ cx, cy }) => [
	[cx - R, cy],
	[cx - R / 2, cy - H],
	[cx + R / 2, cy - H],
	[cx + R, cy],
	[cx + R / 2, cy + H],
	[cx - R / 2, cy + H],
];

// Branches: [from, to] — the `to` end gets a node
const BRANCHES = [
	[
		[477, 450],
		[349, 450],
	], // USA
	[
		[932, 337.42],
		[862, 220],
	], // UK
	[
		[1062, 337.42],
		[1128, 220],
	], // South Korea
	[
		[1127, 450],
		[1263, 450],
	], // UAE
	[
		[867, 675.16],
		[932, 784],
	], // lower right tail
];

const LABELS = [
	{
		id: "uk",
		title: "UK",
		text: ["Dermatology-led", "innovation"],
		x: 660,
		y: 116,
	},
	{
		id: "kr",
		title: "South Korea",
		text: ["Next-gen", "skin science"],
		x: 1180,
		y: 116,
	},
	{
		id: "usa",
		title: "USA",
		text: ["Advanced", "formulation", "standards"],
		x: 134,
		y: 398,
	},
	{
		id: "uae",
		title: "UAE",
		text: ["Premium", "skincare hub"],
		x: 1322,
		y: 398,
	},
	{
		id: "in",
		title: "India",
		text: ["Rooted in", "skin diversity"],
		x: 520,
		y: 711,
	},
];

// Desktop frame (crops the empty margins of the 1600 x 900 artboard)
const FRAME = { x: 120, y: 100, w: 1400, h: 730 };

function Molecule({ viewBox, maps = {}, showIndiaConnector = true }) {
	const nodes = new Map();
	HEXES.forEach((h) =>
		corners(h).forEach(([x, y]) =>
			nodes.set(`${Math.round(x)},${Math.round(y)}`, [x, y]),
		),
	);
	BRANCHES.forEach(([, to]) => nodes.set(`${to[0]},${to[1]}`, to));

	return (
		<svg
			viewBox={viewBox}
			className="block h-auto w-full"
			role="img"
			aria-label="Molecule linking USA, India, UAE, UK and South Korea"
		>
			<g
				className="molecule-links"
				fill="none"
				stroke={BLUE}
				strokeWidth="4.5"
				strokeLinejoin="round"
				strokeLinecap="round"
			>
				{HEXES.map((h) => (
					<polygon
						key={h.id}
						className="molecule-link"
						points={corners(h)
							.map((p) => p.join(","))
							.join(" ")}
					/>
				))}
				{BRANCHES.map(([a, b], i) => (
					<line
						key={i}
						className="molecule-link"
						x1={a[0]}
						y1={a[1]}
						x2={b[0]}
						y2={b[1]}
					/>
				))}
				{showIndiaConnector && (
					<polyline
						className="molecule-link"
						points="737,675.16 704,732 682,732"
						strokeWidth="3"
					/>
				)}
			</g>

			<g fill={BLUE}>
				{[...nodes.values()].map(([x, y]) => (
					<circle key={`${x}-${y}`} cx={x} cy={y} r="11" />
				))}
			</g>

			<g className="molecule-country-markers" aria-hidden="true">
				<circle
					className="molecule-country-marker molecule-country-marker--usa"
					cx="607"
					cy="450"
					r="13"
				/>
				<circle
					className="molecule-country-marker molecule-country-marker--india"
					cx="802"
					cy="562.58"
					r="13"
				/>
				<circle
					className="molecule-country-marker molecule-country-marker--korea"
					cx="1128"
					cy="220"
					r="13"
				/>
			</g>

			{HEXES.map(({ id, cx, cy, map }) =>
				maps[id] ? (
					<image
						key={id}
						href={maps[id]}
						x={cx - map.w / 2}
						y={cy - map.h / 2 + map.dy}
						width={map.w}
						height={map.h}
						preserveAspectRatio="xMidYMid meet"
					/>
				) : null,
			)}
		</svg>
	);
}

function Label({ title, text, className = "", style }) {
	return (
		<div className={className} style={style}>
			<div className="flex items-center gap-[0.55em]">
				<span
					className="inline-block h-[0.5em] w-[0.5em] shrink-0"
					style={{ background: BLUE }}
				/>
				<AnimatedWords
					ariaLabel={title}
					className="font-bold leading-none tracking-[-0.01em] text-[#0c1a30]"
					parts={[{ text: title }]}
				/>
			</div>
			<div className="mt-[0.45em] pl-[1.05em] text-[0.68em] leading-[1.3] text-[#3f4856]">
				{text.map((line, i) => (
					<AnimatedWords
						as="span"
						key={i}
						ariaLabel={line}
						className="block"
						parts={[{ text: line }]}
					/>
				))}
			</div>
		</div>
	);
}

export default function GlobalScience({ maps = {} }) {
	return (
		<section
			className="font-inter w-full px-6 py-12 sm:px-10 lg:py-16"
			style={{
				background: "linear-gradient(180deg, #EAF5FB 0%, #DCEEF8 100%)",
			}}
		>
			<div className="mx-auto max-w-4xl">
				<header className="mx-auto max-w-2xl text-center">
					<AnimatedWords
						as="h2"
						ariaLabel="Science has no limits."
						className="text-2xl font-bold leading-[1.1] tracking-[-0.02em] text-[#111111] sm:text-3xl lg:text-4xl uppercase"
						parts={[
							{ text: "Science has " },
							{ text: "no limits.", className: "text-[#1A9AE2]" },
						]}
					/>
					<AnimatedWords
						as="p"
						ariaLabel="Inspired by skin science across the world. Brought together with purpose."
						className="mt-3 text-sm leading-relaxed text-[#6b6b6b] lg:text-base"
						parts={[
							{
								text: "Inspired by skin science across the world. Brought together with purpose.",
							},
						]}
					/>
				</header>

				{/* Desktop: full diagram with labels placed on the artboard */}
				<div
					className="relative mt-8 hidden lg:block"
					style={{ containerType: "inline-size" }}
				>
					<Molecule
						viewBox={`${FRAME.x} ${FRAME.y} ${FRAME.w} ${FRAME.h}`}
						maps={maps}
					/>
					{LABELS.map((l) => (
						<Label
							key={l.id}
							{...l}
							className="absolute"
							style={{
								left: `${((l.x - FRAME.x) / FRAME.w) * 100}%`,
								top: `${((l.y - FRAME.y) / FRAME.h) * 100}%`,
								fontSize: "2.35cqw",
							}}
						/>
					))}
				</div>

				{/* Mobile & tablet: molecule on its own, labels in a grid below */}
				<div className="mt-8 lg:hidden">
					<div className="mx-auto max-w-sm">
						<Molecule
							viewBox="320 190 970 620"
							maps={maps}
							showIndiaConnector={false}
						/>
					</div>
					<div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-6 text-base sm:grid-cols-3 sm:text-lg">
						{LABELS.map((l) => (
							<Label key={l.id} {...l} />
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
