function Logo({
	className = '',
	wordmark = true,
	showMark = true,
	size = 'md',
	iconClassName = '',
	textClassName = '',
}) {
	const sizes = {
		xs: 'h-7',
		sm: 'h-10',
		md: 'h-14',
		lg: 'h-20',
		xl: 'h-28',
	};

	const textSizes = {
		xs: 'text-[0.9rem]',
		sm: 'text-[1.1rem]',
		md: 'text-[1.5rem]',
		lg: 'text-[2.25rem]',
		xl: 'text-[3.25rem]',
	};

	return (
		<div className={['flex flex-col items-center', className].join(' ')}>
			{showMark ? (
				<svg
					viewBox='0 0 180 180'
					aria-hidden='true'
					className={[
						'shrink-0 text-accent',
						sizes[size] || sizes.md,
						iconClassName,
					].join(' ')}
					fill='none'
					xmlns='http://www.w3.org/2000/svg'>
					<path
						d='M30 138L90 34L150 138'
						stroke='currentColor'
						strokeWidth='12'
						strokeLinecap='round'
						strokeLinejoin='round'
					/>
					<circle
						cx='90'
						cy='110'
						r='12'
						fill='currentColor'
					/>
				</svg>
			) : null}

			{wordmark ? (
				<span
					className={[
						'font-sans font-bold leading-none tracking-[-0.08em] text-accent',
						textSizes[size] || textSizes.md,
						textClassName,
					].join(' ')}>
					ASCEND
				</span>
			) : null}
		</div>
	);
}

export default Logo;
