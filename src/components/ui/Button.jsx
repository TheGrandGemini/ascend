import { motion } from 'framer-motion';

const baseClasses = [
	'inline-flex items-center justify-center gap-2 rounded-[8px] px-6 font-medium transition-all duration-250 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
	'text-[16px] leading-[1.5] font-medium',
].join(' ');

const variants = {
	primary:
		'bg-accent text-background shadow-none hover:bg-[#e64622] active:bg-[#d93f1d] active:translate-y-px focus-visible:outline-accent',
	secondary:
		'border border-border bg-transparent  hover:bg-surface hover:text-primary active:bg-surface-alt active:translate-y-px focus-visible:outline-primary',
	ghost:
		'bg-transparent text-muted hover:bg-surface hover:text-primary active:bg-surface-alt active:text-primary active:translate-y-px focus-visible:outline-primary',
};

const sizes = {
	md: 'h-12',
	lg: 'h-14',
};

function Button({
	children,
	className = '',
	variant = 'primary',
	size = 'md',
	type = 'button',
	...props
}) {
	const MotionButton = motion.button;

	return (
		<MotionButton
			type={type}
			className={[baseClasses, variants[variant], sizes[size], className].join(
				' ',
			)}
			whileHover={{ translateY: -2, scale: 1.02 }}
			whileTap={{ scale: 0.98 }}
			transition={{ type: 'spring', stiffness: 400, damping: 28 }}
			{...props}>
			{children}
		</MotionButton>
	);
}

export default Button;
