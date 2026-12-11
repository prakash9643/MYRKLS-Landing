// BarrierSection.jsx — MYRKLS "Before the glow, the barrier." (React + Tailwind)
// Body text uses `font-inter` from your Tailwind theme.
// Headline serif — add once in index.html:
//   <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet" />
import AnimatedWords from "./AnimatedWords";

const ORANGE = "#f26a1b";
const SERIF = {
	fontFamily: "'DM Serif Display', 'Times New Roman', Georgia, serif",
};

export default function BarrierSection({
	imageSrc = "/girl.png",
	imageAlt = "Woman applying moisturiser to her cheek",
}) {
	return (
		<section
			className="font-inter relative w-full overflow-hidden bg-[#f8f6f4]"
			style={{
				// faint vertical guide lines
				backgroundImage:
					"repeating-linear-gradient(90deg, transparent 0 111px, rgba(0,0,0,0.045) 111px 112px)",
			}}
		>
			<div className="mx-auto grid max-w-6xl grid-cols-1 items-end md:min-h-[30rem] md:grid-cols-[1fr_1.05fr] lg:min-h-[34rem]">
				{/* Text (first on mobile, right on desktop) */}
				<div className="order-1 px-6 pt-12 sm:px-10 md:order-2 md:self-center md:py-14 md:pl-2 md:pr-10 lg:pr-12">
					<AnimatedWords
						as="h2"
						ariaLabel="Before the glow, the barrier."
						className="text-[2.6rem] leading-[1.02] tracking-[-0.015em] text-[#111] sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
						style={SERIF}
						parts={[
							{ text: "Before the " },
							{
								content: (
									<span className="relative inline-block italic">
										glow,
										<svg
											aria-hidden="true"
											viewBox="0 0 260 140"
											fill="none"
											className="pointer-events-none absolute left-[-14%] top-[-28%] h-[150%] w-[128%]"
										>
											<path
											className="glow-circle-path"
												d="M196 14 C 110 2, 18 34, 14 86 C 10 136, 170 142, 236 104 C 276 80, 258 24, 170 16 C 130 13, 100 20, 78 30"
												stroke={ORANGE}
												strokeWidth="4.5"
												strokeLinecap="round"
												vectorEffect="non-scaling-stroke"
											pathLength="1"
											/>
										</svg>
									</span>
								),
							},
							{ break: true },
							{ text: "the " },
							{ text: "barrier.", className: "italic" },
						]}
					/>

					{/* Hand-drawn arrow */}
					<svg
						aria-hidden="true"
						viewBox="0 0 130 120"
						fill="none"
						className="ml-[8%] mt-3 h-14 w-16 sm:h-16 sm:w-20 lg:h-20 lg:w-24"
					>
						<path
							d="M8 6 C 2 42, 30 72, 70 74 C 96 75, 94 50, 80 54 C 66 58, 78 88, 112 101"
							stroke={ORANGE}
							strokeWidth="2.5"
							strokeLinecap="round"
							vectorEffect="non-scaling-stroke"
						/>
						<path
							d="M100 82 L113 102 L90 107"
							stroke={ORANGE}
							strokeWidth="2.5"
							strokeLinecap="round"
							strokeLinejoin="round"
							vectorEffect="non-scaling-stroke"
						/>
					</svg>

					<AnimatedWords
						as="p"
						ariaLabel="Healthy-looking skin begins with a well-supported skin barrier."
						className="mt-4 max-w-sm text-base leading-snug text-[#1f1f1f] sm:text-lg lg:ml-[10%] lg:mt-6 lg:text-xl"
						parts={[{ text: "Healthy-looking skin begins with a well-supported skin barrier." }]}
					/>
				</div>

				{/* Girl PNG, anchored to the bottom edge */}
				<div className="order-2 flex justify-center md:order-1 md:h-full md:items-end md:justify-start">
					<img
						src={imageSrc}
						alt={imageAlt}
						className="mt-8 h-auto w-full max-w-sm object-contain object-bottom md:mt-0 md:max-h-[34rem] md:max-w-none lg:max-h-[38rem]"
						loading="lazy"
					/>
				</div>
			</div>
		</section>
	);
}
