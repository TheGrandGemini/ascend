const variants = {
	default: 'border-border bg-surface text-primary',
	live: 'border-transparent bg-accent/10 text-accent',
	recommended: 'border-border bg-surface-alt text-primary',
};

function Badge({
	children,
	className = '',
	variant = 'default',
	dot = false,
	...props
}) {
	return (
		<span
			className={[
				'inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.08em]',
				variants[variant],
				className,
			].join(' ')}
			{...props}>
			{dot && variant === 'live' ? (
				<span className='h-1.5 w-1.5 rounded-full bg-accent' />
			) : null}
			{children}
		</span>
	);
}

export default Badge;
