// ShapeHero.jsx — "Something is taking shape." (React + Tailwind)
// Uses `font-inter`. Reference artboard: 1525 x 695.
//
//   <ShapeHero />
//   <ShapeHero
//     title="Something is"
//     highlight="taking shape"
//     subtitle={["A new generation of skincare.", "Thoughtfully formulated."]}
//   />

// Grid cell size, in container-width units (82 x 70 px on the reference)
const GRID_LINE = "#f3a3bb";
const CELL_W = "max(5.38cqw, 36px)";
const CELL_H = "max(4.59cqw, 31px)";

export default function ShapeHero({
	title = "Something is",
	highlight = "taking shape",
	subtitle = ["A new generation of skincare.", "Thoughtfully formulated."],
}) {
	return (
		<section
			className="font-inter relative w-full overflow-hidden bg-white [container-type:inline-size] md:aspect-[1525/695]"
			style={{
				backgroundImage: `linear-gradient(to right, ${GRID_LINE} 1px, transparent 1px), linear-gradient(to bottom, ${GRID_LINE} 1px, transparent 1px)`,
				backgroundSize: `${CELL_W} ${CELL_H}`,
			}}
		>
			{/* White panel that masks the grid behind the copy */}
			<div className="relative mb-12 mt-16 flex flex-col justify-center bg-white px-6 py-10 md:absolute md:left-0 md:top-[21.3%] md:m-0 md:h-[68.8%] md:w-[61%] md:py-0 md:pl-[7%] md:pr-0">
				<h1 className="text-[clamp(1.75rem,4.6cqw,4.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#151515] uppercase">
					<span className="block">{title}</span>
					<span className="block text-[#f23e7c]">
						{highlight}
						<span className="text-[#151515]">.</span>
					</span>
				</h1>

				<p className="mt-[3.5%] text-[clamp(0.875rem,2cqw,1.875rem)] leading-[1.3] text-[#7c7c7c]">
					{subtitle.map((line) => (
						<span key={line} className="block">
							{line}
						</span>
					))}
				</p>
			</div>
		</section>
	);
}
