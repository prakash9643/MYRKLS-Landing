import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedWords({
	as: Tag = "span",
	parts,
	className = "",
	ariaLabel,
	style,
}) {
	const elementRef = useRef(null);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const context = gsap.context(() => {
			gsap.fromTo(
				".animated-word",
				{ autoAlpha: 0, y: 24 },
				{
					autoAlpha: 1,
					y: 0,
					duration: 0.65,
					ease: "power3.out",
					stagger: 0.07,
					scrollTrigger: {
						trigger: elementRef.current,
						start: "top 82%",
						once: true,
					},
				},
			);
		}, elementRef);

		return () => context.revert();
	}, []);

	return (
		<Tag
			ref={elementRef}
			className={className}
			style={style}
		>
			{ariaLabel && <span className="sr-only">{ariaLabel}</span>}
			{parts.map((part, partIndex) => {
				if (part.break) return <br key={`break-${partIndex}`} />;

				if (part.content) {
					return (
						<span
							aria-hidden="true"
							className={`animated-word ${part.className ?? ""}`}
							key={`content-${partIndex}`}
						>
							{part.content}
						</span>
					);
				}

				return part.text.split(/(\s+)/).map((piece, pieceIndex) =>
					/\s+/.test(piece) ? (
						piece
					) : (
						<span
							aria-hidden="true"
							className={`animated-word ${part.className ?? ""}`}
							key={`${partIndex}-${pieceIndex}`}
						>
							{piece}
						</span>
					),
				);
			})}
		</Tag>
	);
}
