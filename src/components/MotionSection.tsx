"use client";

import React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

export type MotionSectionVariant = "fade" | "fadeUp" | "fadeRight" | "scale";

interface BaseMotionProps {
	variant?: MotionSectionVariant;
	delay?: number;
	staggerChildren?: number;
}

type MotionSectionProps = BaseMotionProps & Omit<HTMLMotionProps<"section">, "variants" | "initial" | "whileInView" | "viewport" | "transition">;

type MotionItemProps = BaseMotionProps & Omit<HTMLMotionProps<"div">, "variants" | "initial" | "whileInView" | "viewport" | "transition">;

export function MotionSection({
	children,
	className = "",
	variant = "fadeUp",
	delay = 0,
	staggerChildren,
	...rest
}: MotionSectionProps) {
	const prefersReducedMotion = useReducedMotion();

	const variants = {
		fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
		fadeUp: {
			hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
			visible: { opacity: 1, y: 0 },
		},
		fadeRight: {
			hidden: { opacity: 0, x: prefersReducedMotion ? 0 : -24 },
			visible: { opacity: 1, x: 0 },
		},
		scale: {
			hidden: { opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 },
			visible: { opacity: 1, scale: 1 },
		},
	} as const;

	const common = {
		className,
		initial: "hidden" as const,
		whileInView: "visible" as const,
		viewport: { once: true, amount: 0.2 } as const,
		...rest,
	};

	if (staggerChildren && staggerChildren > 0) {
		return (
			<motion.section
				{...common}
				transition={{ staggerChildren, delay }}
			>
				{children}
			</motion.section>
		);
	}

	return (
		<motion.section
			{...common}
			variants={variants[variant]}
			transition={{ duration: 0.6, ease: "easeOut", delay }}
		>
			{children}
		</motion.section>
	);
}

export function MotionItem({
	children,
	className = "",
	variant = "fadeUp",
	delay = 0,
	...rest
}: MotionItemProps) {
	const prefersReducedMotion = useReducedMotion();

	const variants = {
		fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
		fadeUp: {
			hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
			visible: { opacity: 1, y: 0 },
		},
		fadeRight: {
			hidden: { opacity: 0, x: prefersReducedMotion ? 0 : -16 },
			visible: { opacity: 1, x: 0 },
		},
		scale: {
			hidden: { opacity: 0, scale: prefersReducedMotion ? 1 : 0.98 },
			visible: { opacity: 1, scale: 1 },
		},
	} as const;

	return (
		<motion.div
			className={className}
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.2 }}
			variants={variants[variant]}
			transition={{ duration: 0.5, ease: "easeOut", delay }}
			{...rest}
		>
			{children}
		</motion.div>
	);
}
