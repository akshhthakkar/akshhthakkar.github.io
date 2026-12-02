"use client";

import React, { useRef, useEffect } from "react";
import { useMousePosition } from "@/util/mouse";

interface ParticlesProps {
	className?: string;
	quantity?: number;
	staticity?: number;
	ease?: number;
	refresh?: boolean;
}

type Circle = {
	x: number;
	y: number;
	translateX: number;
	translateY: number;
	size: number;
	alpha: number;
	targetAlpha: number;
	dx: number;
	dy: number;
	magnetism: number;
};

export default function Particles({
	className = "",
	quantity = 30,
	staticity = 50,
	ease = 50,
	refresh = false,
}: ParticlesProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const canvasContainerRef = useRef<HTMLDivElement>(null);
	const context = useRef<CanvasRenderingContext2D | null>(null);
	const circles = useRef<Circle[]>([]);
	const mousePosition = useMousePosition();
	const mouse = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
	const canvasSize = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
	const rafRef = useRef<number | null>(null);
	const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;

	const resizeCanvas = () => {
		if (canvasContainerRef.current && canvasRef.current && context.current) {
			circles.current.length = 0;
			canvasSize.current.w = canvasContainerRef.current.offsetWidth;
			canvasSize.current.h = canvasContainerRef.current.offsetHeight;
			canvasRef.current.width = canvasSize.current.w * dpr;
			canvasRef.current.height = canvasSize.current.h * dpr;
			canvasRef.current.style.width = `${canvasSize.current.w}px`;
			canvasRef.current.style.height = `${canvasSize.current.h}px`;
			context.current.setTransform(dpr, 0, 0, dpr, 0, 0);
			context.current.fillStyle = "#ffffff";
		}
	};

	const circleParams = (): Circle => ({
		x: Math.random() * canvasSize.current.w,
		y: Math.random() * canvasSize.current.h,
		translateX: 0,
		translateY: 0,
		size: Math.floor(Math.random() * 2) + 0.1,
		alpha: 0,
		targetAlpha: Math.round((Math.random() * 0.6 + 0.1) * 10) / 10,
		dx: (Math.random() - 0.5) * 0.2,
		dy: (Math.random() - 0.5) * 0.2,
		magnetism: 0.1 + Math.random() * 4,
	});

	const drawParticles = () => {
		const ctx = context.current;
		if (!ctx) return;
		ctx.clearRect(0, 0, canvasSize.current.w, canvasSize.current.h);
		ctx.fillStyle = "#ffffff";
		circles.current.length = 0;
		for (let i = 0; i < quantity; i++) {
			const circle = circleParams();
			circles.current.push(circle);
		}
	};

	const initCanvas = () => {
		resizeCanvas();
		drawParticles();
	};

	useEffect(() => {
		if (canvasRef.current) {
			context.current = canvasRef.current.getContext("2d");
		}
		initCanvas();

		const animate = () => {
			const ctx = context.current;
			if (ctx) {
				const w = canvasSize.current.w;
				const h = canvasSize.current.h;
				const mx = mouse.current.x;
				const my = mouse.current.y;
				const list = circles.current;

				ctx.clearRect(0, 0, w, h);
				ctx.fillStyle = "#ffffff";

				for (let i = 0; i < list.length; i++) {
					const circle = list[i];
					const px = circle.x + circle.translateX;
					const py = circle.y + circle.translateY;
					const s = circle.size;

					const edgeLeft = px - s;
					const edgeRight = w - px - s;
					const edgeTop = py - s;
					const edgeBottom = h - py - s;
					const closestEdge = Math.min(edgeLeft, edgeRight, edgeTop, edgeBottom);

					if (closestEdge > 20) {
						circle.alpha = Math.min(circle.alpha + 0.02, circle.targetAlpha);
					} else if (closestEdge > 0) {
						circle.alpha = circle.targetAlpha * (closestEdge / 20);
					} else {
						circle.alpha = 0;
					}

					circle.x += circle.dx;
					circle.y += circle.dy;
					circle.translateX +=
						(mx / (staticity / circle.magnetism) - circle.translateX) / ease;
					circle.translateY +=
						(my / (staticity / circle.magnetism) - circle.translateY) / ease;

					if (circle.x < -s || circle.x > w + s || circle.y < -s || circle.y > h + s) {
						list[i] = circleParams();
					} else if (circle.alpha > 0.005) {
						ctx.globalAlpha = circle.alpha;
						ctx.beginPath();
						ctx.arc(circle.x + circle.translateX, circle.y + circle.translateY, s, 0, Math.PI * 2);
						ctx.fill();
					}
				}
				ctx.globalAlpha = 1;
			}
			rafRef.current = window.requestAnimationFrame(animate);
		};

		rafRef.current = window.requestAnimationFrame(animate);
		window.addEventListener("resize", initCanvas);

		return () => {
			window.removeEventListener("resize", initCanvas);
			if (rafRef.current !== null) {
				window.cancelAnimationFrame(rafRef.current);
				rafRef.current = null;
			}
		};
	}, [quantity, refresh]);

	useEffect(() => {
		if (canvasRef.current) {
			const rect = canvasRef.current.getBoundingClientRect();
			const { w, h } = canvasSize.current;
			const x = mousePosition.x - rect.left - w / 2;
			const y = mousePosition.y - rect.top - h / 2;
			if (x < w / 2 && x > -w / 2 && y < h / 2 && y > -h / 2) {
				mouse.current.x = x;
				mouse.current.y = y;
			}
		}
	}, [mousePosition.x, mousePosition.y]);

	return (
		<div className={className} ref={canvasContainerRef} aria-hidden="true">
			<canvas ref={canvasRef} />
		</div>
	);
}
