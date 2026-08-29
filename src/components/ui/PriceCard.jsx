import Button from './Button';

function PriceCard({
	price,
	priceSuffix = '/mo',
	description,
	features = [],
	featured = false,
	primaryActionLabel = 'Get started',
	buttonVariant,
	className = '',
}) {
	const isFeatured = featured;
	const tagLabel = isFeatured ? 'Performance' : 'Foundation';

	return (
		<article
			className={[
				'w-full   border border-border p-12 text-left bg-surface',
				className,
			]}>
			<div className='mb-5 flex flex-col justify-between items-start gap-4 '>
				<p
					className={`text-overline tracking-[0.18em] ${isFeatured ? 'text-accent' : 'text-muted'}`}>
					{tagLabel}
				</p>

				<div className='mb-6 inline-flex items-end justify-center'>
					<p className=']  text-display-2  text-primary'>€{price}</p>
					<span className='mb-2 text-[12px] font-normal text-muted leading-1'>
						{priceSuffix}
					</span>
				</div>

				<p className='max-w-105 text-body-s text-muted'>{description}</p>
			</div>

			<div className='mt-8 border-t border-border pt-6'>
				<ul className='space-y-4'>
					{features.map((feature) => (
						<li
							key={feature}
							className='flex items-center gap-4 text-body-s text-muted'>
							<span className='inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] bg-accent text-[12px] font-bold leading-none text-background'>
								✓
							</span>
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</div>

			<div className='mt-8'>
				<Button
					variant={buttonVariant || (isFeatured ? 'primary' : 'secondary')}
					size='lg'
					className={[
						'w-full justify-center uppercase tracking-[0.08em]',
						isFeatured
							? 'bg-accent text-background'
							: 'border border-border bg-transparent text-primary',
					]}
					type='button'>
					{primaryActionLabel}
				</Button>
			</div>
		</article>
	);
}

export default PriceCard;
