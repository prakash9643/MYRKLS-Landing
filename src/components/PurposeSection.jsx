// PurposeSection.jsx — MYRKLS "Every active has a purpose." (React + Tailwind)
// Body text uses `font-inter`. Numbers use DM Serif Display (same link as BarrierSection).

const YELLOW = "#f2b705";
const OLIVE = "#7d7426";
const SERIF = {
	fontFamily: "'DM Serif Display', 'Times New Roman', Georgia, serif",
};

// Drawn in the reference image's coordinate space, cropped to this frame
const FRAME = { x: 80, y: 70, w: 1460, h: 790 };
const CIRCLE = { cx: 790, cy: 490, r: 345 };
const BOTTLE = { x: 560, y: 80, w: 460, h: 740 };

const POINTS = [
	{
		n: "01",
		title: "Evidence-led",
		text: "Research before trends.",
		x: 105,
		y: 108,
		line: "105,254 343,254 476,353",
		dot: [476, 353],
	},
	{
		n: "02",
		title: "Barrier-first",
		text: "Skin health at the centre.",
		x: 1183,
		y: 104,
		line: "1499,252 1213,252 1098,340",
		dot: [1098, 340],
	},
	{
		n: "03",
		title: "Globally inspired",
		text: "Knowledge beyond borders.",
		x: 105,
		y: 676,
		line: "175,721 348,721 467,600",
		dot: [467, 600],
	},
	{
		n: "04",
		title: "Results-focused",
		text: "Performance with purpose.",
		x: 1183,
		y: 684,
		line: "1499,717 1280,717 1129,551",
		dot: [1129, 551],
	},
];

const pct = (v, start, size) => `${((v - start) / size) * 100}%`;

function Point({ n, title, text, className = "", style }) {
	return (
		<div className={className} style={style}>
			<div
				className="text-[1.6em] leading-none"
				style={{ ...SERIF, color: OLIVE }}
			>
				{n}
			</div>
			<h3 className="mt-[0.2em] font-semibold leading-tight tracking-[-0.01em] text-[#111]">
				{title}
			</h3>
			<p className="mt-[0.15em] text-[0.72em] leading-snug text-[#2b2b2b]">
				{text}
			</p>
		</div>
	);
}

export default function PurposeSection({
	bottleSrc = "/yellow.png",
	bottleAlt = "Myrkls serum dropper bottle",
}) {
	return (
		<section
			className="font-inter w-full bg-[#FFF9E6] px-6 py-12 sm:px-10 lg:py-16"
			style={{
				backgroundColor: "#FFF9E6",
				backgroundImage:
					"repeating-linear-gradient(90deg, transparent 0 111px, rgba(0,0,0,0.045) 111px 112px)",
			}}
		>
			<header className="mx-auto max-w-2xl text-center">
				<h2 className="text-2xl font-bold leading-[1.1] tracking-[-0.02em] text-[#111] sm:text-3xl lg:text-4xl uppercase">
					Every active has a{" "}
					<span style={{ color: YELLOW }}>purpose.</span>
				</h2>
				<p className="mt-3 text-sm leading-relaxed text-[#111] lg:text-base">
					No unnecessary complexity. Just considered ingredients,
					guided by science.
				</p>
			</header>

			{/* Desktop: diagram with callouts */}
			<div
				className="relative mx-auto mt-8 hidden max-w-[60rem] lg:block"
				style={{
					containerType: "inline-size",
					aspectRatio: `${FRAME.w} / ${FRAME.h}`,
				}}
			>
				<svg
					viewBox={`${FRAME.x} ${FRAME.y} ${FRAME.w} ${FRAME.h}`}
					className="absolute inset-0 h-full w-full"
					aria-hidden="true"
				>
					<circle
						className="purpose-diagram-circle"
						cx={CIRCLE.cx}
						cy={CIRCLE.cy}
						r={CIRCLE.r}
						pathLength="1"
						fill="none"
						stroke="#1a1a1a"
						strokeWidth="1.6"
					/>
					<g
						className="purpose-diagram-lines"
						fill="none"
						stroke="#1a1a1a"
						strokeWidth="1.6"
						strokeLinejoin="round"
					>
						{POINTS.map((p) => (
							<polyline
								key={p.n}
								className="purpose-diagram-line"
								points={p.line}
								pathLength="1"
							/>
						))}
					</g>
					<g fill="#111">
						{POINTS.map((p) => (
							<circle
								key={p.n}
								cx={p.dot[0]}
								cy={p.dot[1]}
								r="6"
							/>
						))}
					</g>
				</svg>

				<img
					src={bottleSrc}
					alt={bottleAlt}
					className="purpose-bottle absolute object-contain"
					style={{
						left: pct(BOTTLE.x, FRAME.x, FRAME.w),
						top: pct(BOTTLE.y, FRAME.y, FRAME.h),
						width: `${(BOTTLE.w / FRAME.w) * 100}%`,
						height: `${(BOTTLE.h / FRAME.h) * 100}%`,
					}}
					loading="lazy"
				/>

				{POINTS.map((p) => (
					<Point
						key={p.n}
						{...p}
						className="absolute"
						style={{
							left: pct(p.x, FRAME.x, FRAME.w),
							top: pct(p.y, FRAME.y, FRAME.h),
							fontSize: "2.2cqw",
						}}
					/>
				))}
			</div>

			{/* Mobile & tablet: bottle in circle, points in a grid */}
			<div className="mx-auto mt-8 max-w-md lg:hidden">
				<div className="relative mx-auto aspect-square w-[78%]">
					<div className="purpose-mobile-circle absolute inset-0 rounded-full border border-[#1a1a1a]" />
					<img
						src={bottleSrc}
						alt={bottleAlt}
						className="purpose-bottle absolute left-1/2 top-[-8%] h-[112%] w-auto -translate-x-1/2 object-contain"
						loading="lazy"
					/>
				</div>
				<div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 text-lg sm:text-xl">
					{POINTS.map((p) => (
						<Point key={p.n} {...p} />
					))}
				</div>
			</div>
		</section>
	);
}
