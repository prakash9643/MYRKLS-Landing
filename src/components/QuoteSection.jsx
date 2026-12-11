import AnimatedWords from "./AnimatedWords";

// Fine paper grain (SVG noise), tiled over the sheet
const PAPER_GRAIN =
	"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const SECTION_BG = "#f1dd98";

function PaperSheet() {
	return (
		<div
			aria-hidden="true"
			className="pointer-events-none absolute inset-0 -rotate-[1.2deg]"
			style={{
				filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.12)) drop-shadow(0 16px 30px rgba(40,30,20,0.18))",
			}}
		>
			<div
				className="relative h-full w-full bg-[#fffaeb]"
				style={{
					backgroundImage: PAPER_GRAIN,
					// slightly uneven, hand-cut edges
					clipPath:
						"polygon(0.3% 0.8%, 30% 0.4%, 62% 0.7%, 100% 0%, 99.7% 35%, 100% 70%, 99.5% 99.6%, 60% 100%, 25% 99.5%, 0.6% 100%, 0% 62%, 0.4% 30%)",
				}}
			>
				{/* Punched holes along the top edge */}
				<div className="absolute inset-x-[2.2%] top-[3.2%] flex justify-between sm:top-[3.6%]">
					{Array.from({ length: 10 }).map((_, i) => (
						<span
							key={i}
							className="block aspect-square w-[5.6%] rounded-[24%]"
							style={{
								background: SECTION_BG,
								boxShadow:
									"inset 0 1px 2px rgba(0,0,0,0.12)",
							}}
						/>
					))}
				</div>
			</div>
		</div>
	);
}

export default function QuoteSection() {
	return (
		<section className="font-inter flex w-full justify-center bg-[#faf9f8] px-5 py-16 sm:px-10 sm:py-20 lg:py-28">
			<div className="relative w-full max-w-3xl">
				<PaperSheet />

				<figure className="relative px-6 pb-10 pt-[18%] sm:px-12 sm:pb-14 sm:pt-[13%] lg:px-16 lg:pb-16">
					<div className="relative pl-7 sm:pl-10 lg:pl-12">
						<span
							aria-hidden="true"
							className="absolute left-0 top-0 font-serif text-3xl font-bold leading-none text-[#2a2a2a] sm:text-4xl lg:text-5xl"
						>
							&#8220;
						</span>

						<blockquote className="text-2xl leading-[1.25] tracking-[-0.01em] text-[#262626] sm:text-3xl lg:text-[2.5rem]">
							<AnimatedWords
								as="p"
								ariaLabel="Beyond the surface."
								className="font-semibold"
								parts={[
									{ text: "Beyond the surface." },
								]}
							/>
							<AnimatedWords
								as="p"
								ariaLabel="We believe skincare should begin with understanding your skin, not just its concerns."
								className="font-normal"
								parts={[
									{
										text: "We believe skincare should begin with understanding your skin,",
									},
									{
										text: "not just its concerns.",
										className: "text-[#a8a8a8]",
									},
									{
										text: "\u201D",
										className:
											"ml-3 inline-block translate-y-[0.35em] font-serif text-[1.1em] font-bold leading-none text-[#a8a8a8]",
									},
								]}
							/>
						</blockquote>
					</div>
				</figure>
			</div>
		</section>
	);
}
