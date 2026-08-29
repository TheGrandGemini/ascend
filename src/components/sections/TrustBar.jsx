import { useEffect, useState, useRef } from 'react';

const stats = [
	{
		id: 'members',
		target: 2400,
		suffix: '+',
		label: 'Active Members',
		format: 'number',
	},
	{
		id: 'rating',
		target: 4.9,
		suffix: '★',
		label: 'Member Rating',
		format: 'decimal',
	},
	{
		id: 'coaches',
		target: 18,
		suffix: '',
		label: 'Certified Coaches',
		format: 'number',
	},
	{
		id: 'contracts',
		target: null,
		suffix: '',
		label: 'No Contracts',
		format: 'text',
	},
];

function CountUp({ target, suffix, format, start = true }) {
	const [value, setValue] = useState(0);

	useEffect(() => {
		if (target === null) return undefined;
		if (!start) return undefined;

		let frameId = null;
		let startTs = null;
		const duration = 2000;

		const updateValue = (timestamp) => {
			if (startTs === null) startTs = timestamp;

			const progress = Math.min((timestamp - startTs) / duration, 1);
			const eased = 1 - (1 - progress) ** 3;
			setValue(target * eased);

			if (progress < 1) {
				frameId = requestAnimationFrame(updateValue);
			}
		};

		frameId = requestAnimationFrame(updateValue);

		return () => {
			if (frameId) cancelAnimationFrame(frameId);
		};
	}, [target, start]);

	if (format === 'decimal') {
		return (
			<span>
				{value.toLocaleString('en-US', {
					minimumFractionDigits: 1,
					maximumFractionDigits: 1,
				})}
				{suffix}
			</span>
		);
	}

	if (format === 'number') {
		return (
			<span>
				{Math.round(value).toLocaleString('en-US')}
				{suffix}
			</span>
		);
	}

	return <span>{suffix}</span>;
}

function TrustBar() {
	const containerRef = useRef(null);
	const [inView, setInView] = useState(false);

	useEffect(() => {
		const el = containerRef.current;
		if (!el) return;

		const obs = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];
				if (entry.isIntersecting) {
					setInView(true);
					obs.disconnect();
				}
			},
			{ threshold: 0.25 },
		);

		obs.observe(el);

		return () => obs.disconnect();
	}, []);

	return (
		<section
			className=' bg-surface h-fit'
			ref={containerRef}>
			<div className='mx-auto grid w-full items-center justify-items-center grid-cols-2 xl:grid-cols-4'>
				{stats.map((stat, index) => (
					<div
						key={stat.id}
						className={[
							'flex min-h-45 w-full flex-col border-border border-r-2 border-b-2 items-center justify-center px-4 py-8 text-center',
							index > 0
								? 'border-t border-border  md:border-t-0 md:border-l'
								: '',
						].join(' ')}>
						{stat.format === 'text' ? (
							<div className='text-[clamp(2.2rem,2.8vw,5.5rem)] font-bold leading-[0.9] tracking-[-0.06em] text-white'>
								No Contracts
							</div>
						) : (
							<div className='text-[clamp(2.2rem,2.8vw,5.5rem)] font-bold leading-[0.9] tracking-[-0.06em] text-white'>
								<CountUp
									target={stat.target}
									suffix={stat.suffix}
									format={stat.format}
									start={inView}
								/>
							</div>
						)}

						<p className='mt-4 max-w-[18ch] text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white/80 sm:text-[0.8rem]'>
							{stat.label}
						</p>
					</div>
				))}
			</div>
		</section>
	);
}

export default TrustBar;
