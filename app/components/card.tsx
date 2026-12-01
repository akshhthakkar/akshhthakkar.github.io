"use client";
import { motion, useMotionTemplate, useSpring } from "framer-motion";
import { PropsWithChildren } from "react";

export const Card: React.FC<PropsWithChildren> = ({ children }) => {
	const mouseX = useSpring(0, { stiffness: 500, damping: 100 });
	const mouseY = useSpring(0, { stiffness: 500, damping: 100 });

	function updateSpotlight(e: React.PointerEvent<HTMLDivElement>) {
		const { left, top } = e.currentTarget.getBoundingClientRect();
		mouseX.set(e.clientX - left);
		mouseY.set(e.clientY - top);
	}

	const maskImage = useMotionTemplate`radial-gradient(240px at ${mouseX}px ${mouseY}px, white, transparent)`;
	const style = { maskImage, WebkitMaskImage: maskImage };

	return (
		<div
			onPointerMove={updateSpotlight}
			onPointerDown={updateSpotlight}
			className="h-full overflow-hidden relative duration-300 border rounded-xl hover:bg-zinc-800/10 active:bg-zinc-800/15 active:scale-[0.99] group md:gap-8 hover:border-zinc-400/50 active:border-zinc-400/50 border-zinc-600"
		>
			<div className="pointer-events-none">
				<div className="absolute inset-0 z-0 transition duration-1000 [mask-image:linear-gradient(black,transparent)]" />
				<motion.div
					className="absolute inset-0 z-10 bg-gradient-to-br opacity-100 via-zinc-100/10 transition duration-1000 group-hover:opacity-50 group-active:opacity-60"
					style={style}
				/>
				<motion.div
					className="absolute inset-0 z-10 opacity-0 mix-blend-overlay transition duration-1000 group-hover:opacity-100 group-active:opacity-100"
					style={style}
				/>
			</div>

			{children}
		</div>
	);
};
