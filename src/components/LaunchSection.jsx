// LaunchSection.jsx — MYRKLS "Not just another launch." (React + Tailwind)
// Uses `font-inter`. Pass up to three photos via `images`:
//   <LaunchSection images={["/1.jpg", "/2.jpg", "/3.jpg"]} />

// Artboard taken from the reference (681 x 658), cropped to the stick + cards
const AB = { x: 40, y: 262, w: 606, h: 362 };
const RINGS = [172, 343, 515];
const CARDS = [
	{ cx: 150, top: 410, w: 184, h: 188, rot: -5 },
	{ cx: 343, top: 424, w: 170, h: 186, rot: 0 },
	{ cx: 538, top: 408, w: 184, h: 190, rot: 5 },
];

const px = (v) => `${((v - AB.x) / AB.w) * 100}%`;
const py = (v) => `${((v - AB.y) / AB.h) * 100}%`;

function MetalDefs() {
	return (
		<defs>
			<linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#fbfbfb" />
				<stop offset="0.35" stopColor="#b9bcc0" />
				<stop offset="0.55" stopColor="#7d8186" />
				<stop offset="0.8" stopColor="#dfe1e3" />
				<stop offset="1" stopColor="#8b8f94" />
			</linearGradient>
			<filter
				id="pinShadow"
				x="-10%"
				y="-30%"
				width="120%"
				height="160%"
			>
				<feDropShadow
					dx="0"
					dy="3"
					stdDeviation="3"
					floodOpacity="0.18"
				/>
			</filter>
		</defs>
	);
}

function Stick() {
	return (
		<svg
			viewBox={`${AB.x} ${AB.y} ${AB.w} ${AB.h}`}
			className="absolute inset-0 h-full w-full"
			aria-hidden="true"
		>
			<defs>
				<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#e9cfa6" />
					<stop offset="0.3" stopColor="#c99a62" />
					<stop offset="0.65" stopColor="#a87843" />
					<stop offset="1" stopColor="#7a5128" />
				</linearGradient>
				<linearGradient id="woodEnd" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stopColor="#e2bf8c" />
					<stop offset="1" stopColor="#a8773f" />
				</linearGradient>
				<filter
					id="stickShadow"
					x="-5%"
					y="-100%"
					width="110%"
					height="300%"
				>
					<feDropShadow
						dx="0"
						dy="5"
						stdDeviation="4"
						floodOpacity="0.22"
					/>
				</filter>
			</defs>

			<g filter="url(#stickShadow)">
				{/* Stick body */}
				<path
					d="M48 351 C 200 349, 480 350, 638 352 L 638 374 C 480 376, 200 375, 48 373 Z"
					fill="url(#wood)"
				/>
				{/* Left end (cut face) */}
				<ellipse
					cx="48"
					cy="362"
					rx="5"
					ry="11"
					fill="url(#woodEnd)"
				/>
				<ellipse
					cx="48"
					cy="362"
					rx="2.4"
					ry="5.5"
					fill="none"
					stroke="#8a5d2f"
					strokeWidth="0.8"
				/>
				{/* Right end (cut face) */}
				<ellipse
					cx="638"
					cy="363"
					rx="5"
					ry="11"
					fill="url(#woodEnd)"
				/>
				<ellipse
					cx="638"
					cy="363"
					rx="2.4"
					ry="5.5"
					fill="none"
					stroke="#8a5d2f"
					strokeWidth="0.8"
				/>
			</g>

			{/* Wood grain */}
			<g fill="none" strokeLinecap="round">
				<path
					d="M70 358 C 150 356, 210 360, 300 357.5"
					stroke="#7a5128"
					strokeOpacity="0.45"
					strokeWidth="1"
				/>
				<path
					d="M330 365 C 410 362, 490 367, 616 364"
					stroke="#7a5128"
					strokeOpacity="0.45"
					strokeWidth="1"
				/>
				<path
					d="M100 368 C 180 366, 250 370, 350 367.5"
					stroke="#5d3b1b"
					strokeOpacity="0.3"
					strokeWidth="0.9"
				/>
				{/* Top highlight */}
				<path
					d="M58 354 C 230 352, 480 352.6, 628 354.6"
					stroke="#fff"
					strokeOpacity="0.55"
					strokeWidth="1.6"
				/>
			</g>

			{/* Small knots */}
			<ellipse
				cx="232"
				cy="363"
				rx="6"
				ry="3.4"
				fill="#7a5128"
				fillOpacity="0.55"
			/>
			<ellipse
				cx="232"
				cy="362.6"
				rx="3"
				ry="1.6"
				fill="#4d3018"
				fillOpacity="0.5"
			/>
			<ellipse
				cx="478"
				cy="364"
				rx="5"
				ry="2.8"
				fill="#7a5128"
				fillOpacity="0.5"
			/>
		</svg>
	);
}

function Rings() {
	return (
		<svg
			viewBox={`${AB.x} ${AB.y} ${AB.w} ${AB.h}`}
			className="pointer-events-none absolute inset-0 h-full w-full"
			aria-hidden="true"
		>
			<MetalDefs />
			{RINGS.map((x, i) => (
				<g key={x} filter="url(#pinShadow)">
					{/* punched hole in the card */}
					<circle
						cx={x}
						cy={CARDS[i].top + 9}
						r="3.2"
						fill="#2b2b2b"
					/>
					<ellipse
						cx={x}
						cy="394"
						rx="8"
						ry="28"
						fill="none"
						stroke="url(#metal)"
						strokeWidth="3.6"
					/>
					<ellipse
						cx={x - 1}
						cy="394"
						rx="7"
						ry="27"
						fill="none"
						stroke="#fff"
						strokeOpacity="0.7"
						strokeWidth="0.9"
					/>
				</g>
			))}
		</svg>
	);
}

export default function LaunchSection({
	images = ["/pin-1.jpeg", "/pin-2.jpeg", "/pin-3.jpeg"],
}) {
	return (
		<section
			className="font-inter w-full px-5 py-12 sm:py-16 [container-type:inline-size]"
			style={{
				backgroundImage:
					"linear-gradient(to right, #c6e5f2 1px, transparent 1px), linear-gradient(to bottom, #c6e5f2 1px, transparent 1px), radial-gradient(ellipse at 80% 0%, #FFFFFF 0%, rgba(255,255,255,0) 55%)",
				backgroundSize:
					"max(5.38cqw, 36px) max(4.59cqw, 31px), max(5.38cqw, 36px) max(4.59cqw, 31px), auto",
				backgroundColor: "#FFFFFF",
			}}
		>
			<div className="relative mx-auto max-w-[52rem] bg-white px-4 py-8 shadow-[0_12px_32px_rgba(0,0,0,0.08)] sm:px-8 sm:py-10">
				<header className="mx-auto max-w-2xl text-center">
					<h2 className="text-3xl font-bold leading-[1.15] tracking-[-0.02em] sm:text-4xl lg:text-5xl uppercase">
						<span className="block text-2xl font-semibold text-[#111] sm:text-3xl lg:text-4xl">
							Not just another launch.
						</span>
						<span className="block text-[#0b8fc7]">
							A new standard.
						</span>
					</h2>
					<p className="mt-4 text-sm text-[#6b6b6b] sm:text-base lg:text-lg">
						Be the first to experience MYRKLS.
					</p>
				</header>

				<div
					className="relative mx-auto mt-8 w-full max-w-[40rem] sm:mt-10"
					style={{ aspectRatio: `${AB.w} / ${AB.h}` }}
				>
					<Stick />

					{CARDS.map((c, i) => (
						<div
							key={i}
							className="absolute bg-white p-[2.4%] shadow-[0_10px_22px_rgba(0,0,0,0.16),0_1px_3px_rgba(0,0,0,0.12)]"
							style={{
								left: px(c.cx - c.w / 2),
								top: py(c.top),
								width: `${(c.w / AB.w) * 100}%`,
								height: `${(c.h / AB.h) * 100}%`,
								transform: `rotate(${c.rot}deg)`,
								transformOrigin: "50% 4%",
							}}
						>
							<div className="h-full w-full overflow-hidden bg-[#c9c9c9]">
								{images[i] && (
									<img
										src={images[i]}
										alt=""
										className="h-full w-full object-cover"
										loading="lazy"
									/>
								)}
							</div>
						</div>
					))}

					<Rings />
				</div>
			</div>
		</section>
	);
}
