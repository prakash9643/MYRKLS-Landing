// ComingSoon.jsx — MYRKLS split section (React + Tailwind)
// Uses the `font-inter` utility from your Tailwind theme (--font-inter).
import AnimatedWords from "./AnimatedWords";

export default function ComingSoon({
	imageSrc = "/coming-soon.jpeg",
	imageAlt = "coming soon",
	onNotify = () => {},
}) {
	return (
		<section className="font-inter grid w-full grid-cols-1 bg-[#faf9f8] md:min-h-[28rem] md:grid-cols-2 lg:min-h-[32rem]">
			{/* Left: image panel (grey until an image is passed) */}
			<div className="order-2 relative aspect-square w-full overflow-hidden bg-[#c8c8c8] md:order-1 md:aspect-auto md:h-full">
				{imageSrc && (
					<img
						src={imageSrc}
						alt={imageAlt}
						className="absolute inset-0 h-full w-full object-cover"
					/>
				)}
			</div>

			{/* Right: content */}
			<div className="order-1 flex items-center px-6 py-10 sm:px-10 lg:px-14 md:order-2">
				<div className="w-full max-w-md">
					<AnimatedWords
						as="h2"
						ariaLabel="Skin deserves better science."
						className="coming-soon__heading text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-[#161616] sm:text-4xl lg:text-[2.75rem]"
						parts={[
							{ text: "Skin deserves " },
							{
								text: "better science.",
								className: "coming-soon__highlight",
							},
						]}
					/>

					<AnimatedWords
						as="p"
						ariaLabel="Where global active science meets everyday skincare."
						className="mt-4 max-w-sm text-base leading-relaxed text-[#6b6b6b] lg:text-lg"
						parts={[
							{
								text: "Where global active science meets everyday skincare.",
							},
						]}
					/>

					<button
						type="button"
						onClick={onNotify}
						className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#161616] px-8 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#e66594] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7385] focus-visible:ring-offset-4 focus-visible:ring-offset-[#faf9f8] lg:h-12 lg:px-10"
					>
						<AnimatedWords
							ariaLabel="Coming Soon"
							parts={[{ text: "Coming Soon" }]}
						/>
					</button>

					<AnimatedWords
						as="p"
						ariaLabel="Myrkls. Coming soon."
						className="mt-6 text-xs font-medium uppercase tracking-[0.12em] text-[#2a7385] sm:text-sm"
						parts={[{ text: "Myrkls / Coming soon" }]}
					/>
				</div>
			</div>
		</section>
	);
}
