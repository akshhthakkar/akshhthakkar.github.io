import { useEffect, useState } from "react";

interface MousePosition {
	x: number;
	y: number;
}

export function useMousePosition(): MousePosition {
	const [mousePosition, setMousePosition] = useState<MousePosition>({
		x: 0,
		y: 0,
	});

	useEffect(() => {
		const handlePointer = (event: PointerEvent) => {
			setMousePosition({ x: event.clientX, y: event.clientY });
		};

		window.addEventListener("pointermove", handlePointer, { passive: true });
		window.addEventListener("pointerdown", handlePointer, { passive: true });

		return () => {
			window.removeEventListener("pointermove", handlePointer);
			window.removeEventListener("pointerdown", handlePointer);
		};
	}, []);

	return mousePosition;
}
