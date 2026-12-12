import { useEffect, useRef } from "react";

export default function useTechText(text) {
	const containerRef = useRef(null);
	const canvasRef = useRef(null);

	useEffect(() => {
		const container = containerRef.current;
		const canvas = canvasRef.current;

		if (!container || !canvas) return;

		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		let particles = [];
		let animationFrame;
		let width = 0;
		let height = 0;

		const mouse = {
			x: -1000,
			y: -1000,
		};

		const particleSize = 2;
		const sampleGap = 4;
		const mouseRadius = 110;

		const createParticles = () => {
			const rect = container.getBoundingClientRect();

			width = rect.width;
			height = rect.height;

			if (!width || !height) return;

			const dpr = Math.min(window.devicePixelRatio || 1, 2);

			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);

			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			const offscreen = document.createElement("canvas");
			offscreen.width = Math.ceil(width);
			offscreen.height = Math.ceil(height);

			const offCtx = offscreen.getContext("2d");

			if (!offCtx) return;

			const isMobile = width < 640;

			const lines = isMobile ? ["TEMAN", "TUMBUH", "KEMBANG"] : [text];

			let fontSize = isMobile ? width * 0.28 : height * 0.7;

			const maxWidth = width * 0.96;

			offCtx.font = `800 ${fontSize}px Montserrat, sans-serif`;

			const longestLine = Math.max(
				...lines.map((line) => offCtx.measureText(line).width),
			);

			if (longestLine > maxWidth) {
				fontSize *= maxWidth / longestLine;
			}

			offCtx.font = `800 ${fontSize}px Montserrat, sans-serif`;
			offCtx.textAlign = "center";
			offCtx.textBaseline = "middle";
			offCtx.fillStyle = "#ededed";

			const lineHeight = fontSize * 1.1;

			const startY = height / 2 - ((lines.length - 1) * lineHeight) / 2;

			lines.forEach((line, index) => {
				offCtx.fillText(line, width / 2, startY + index * lineHeight);
			});

			const imageData = offCtx.getImageData(
				0,
				0,
				offscreen.width,
				offscreen.height,
			);

			const data = imageData.data;

			particles = [];

			for (let y = 0; y < offscreen.height; y += sampleGap) {
				for (let x = 0; x < offscreen.width; x += sampleGap) {
					const index = (y * offscreen.width + x) * 4;

					if (data[index + 3] > 128) {
						particles.push({
							x,
							y,
							targetX: x,
							targetY: y,
							vx: 0,
							vy: 0,
						});
					}
				}
			}
		};

		const animate = () => {
			ctx.clearRect(0, 0, width, height);

			particles.forEach((particle) => {
				const dx = particle.targetX - particle.x;
				const dy = particle.targetY - particle.y;

				const mouseX = particle.x - mouse.x;
				const mouseY = particle.y - mouse.y;

				const distance = Math.sqrt(mouseX * mouseX + mouseY * mouseY);

				if (distance < mouseRadius) {
					const force = (mouseRadius - distance) / mouseRadius;
					const angle = Math.atan2(mouseY, mouseX);

					particle.vx += Math.cos(angle) * force * 2.5;
					particle.vy += Math.sin(angle) * force * 2.5;
				}

				particle.vx += dx * 0.045;
				particle.vy += dy * 0.045;

				particle.vx *= 0.86;
				particle.vy *= 0.86;

				particle.x += particle.vx;
				particle.y += particle.vy;

				ctx.fillStyle = "#ededed";

				ctx.fillRect(particle.x, particle.y, particleSize, particleSize);
			});

			animationFrame = requestAnimationFrame(animate);
		};

		const handleMouseMove = (event) => {
			const rect = canvas.getBoundingClientRect();

			mouse.x = event.clientX - rect.left;
			mouse.y = event.clientY - rect.top;
		};

		const handleMouseLeave = () => {
			mouse.x = -1000;
			mouse.y = -1000;
		};

		createParticles();
		animate();

		canvas.addEventListener("pointermove", handleMouseMove);
		canvas.addEventListener("pointerleave", handleMouseLeave);

		const observer = new ResizeObserver(() => {
			createParticles();
		});

		observer.observe(container);

		return () => {
			cancelAnimationFrame(animationFrame);
			observer.disconnect();

			canvas.removeEventListener("pointermove", handleMouseMove);
			canvas.removeEventListener("pointerleave", handleMouseLeave);
		};
	}, [text]);

	return {
		containerRef,
		canvasRef,
	};
}
