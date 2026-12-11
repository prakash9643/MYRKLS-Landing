// Hero.jsx — MYRKLS hero section (React + Tailwind)
//
// 1. Put your bottles PNG (transparent background) in /public, e.g. /public/bottles.png
// 2. Add the font once in index.html (or your global CSS):
//    <link rel="preconnect" href="https://fonts.googleapis.com" />
//    <link href="https://fonts.googleapis.com/css2?family=Jost:wght@200;300&display=swap" rel="stylesheet" />

export default function Hero({
	title = "MYRKLS",
	bottlesSrc = "/hero.png",
	bottlesAlt = "Three dropper serum bottles in pink, yellow and blue",
}) {
	return (
		<section className="hero" aria-label={title}>
			<h1 className="sr-only">{title}</h1>

			{/* Wordmark — sits behind the bottles */}
			<div aria-hidden="true" className="hero__title">
				{title}
			</div>

			{/* Bottles PNG — overlaps the lower half of the wordmark */}
			<div className="hero__products">
				<img
					src={bottlesSrc}
					alt={bottlesAlt}
					className="mx-auto h-auto w-full object-contain"
					loading="eager"
					fetchPriority="high"
					draggable="false"
					onError={(event) => {
						event.currentTarget.hidden = true;
					}}
				/>

				{/* Soft floor shadow under the bottles */}
				<div aria-hidden="true" className="hero__shadow" />
			</div>
		</section>
	);
}
