import Section from '../layout/Section';
import PriceCard from '../ui/PriceCard';

const plans = [
	{
		planName: 'Foundation',
		price: '149',
		priceSuffix: '/mo',
		description:
			'Full facility access with group programming and performance tracking.',
		features: [
			'Unlimited facility access, 05:00-23:00',
			'All group training sessions',
			'Performance tracking dashboard',
			'Monthly group assessment',
			'Recovery suite access',
		],
		featured: false,
		buttonVariant: 'secondary',
		primaryActionLabel: 'Get started',
	},
	{
		planName: 'Performance',
		price: '249',
		priceSuffix: '/mo',
		description:
			'Structured individual programming with quarterly coaching reviews.',
		features: [
			'Everything in Foundation',
			'Personalised training programme',
			'Quarterly 1:1 coaching review',
			'Nutritional baseline protocol',
			'Priority booking on all sessions',
			'Biometric progress tracking',
		],
		featured: true,
		buttonVariant: 'primary',
		primaryActionLabel: 'Get started',
	},
];

function Membership() {
	return (
		<Section className='bg-background'>
			<div className='grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-[0.96fr_1.04fr_1.04fr] md:items-start lg:items-start'>
				<div className='pt-4 lg:pt-6 md:col-span-2 lg:col-span-1'>
					<p className='text-overline tracking-[0.18em] text-accent'>
						Membership
					</p>

					<div className='flex flex-col justify-between gap-3'>
						<h2 className='mt-4 text-heading-1 font-bold leading-[0.88] tracking-[-0.07em] text-primary'>
							One commitment.
							<br />
							Every advantage.
						</h2>

						<p className='text-muted text-body-s'>
							No annual contracts. No initiation fees. Cancel with 30 days
							notice.
						</p>
					</div>

					<div className='mt-8 border-t border-border pt-6'>
						<ul className='space-y-3 text-left text-body-s text-faint'>
							<li>All memberships include</li>
							<li>Guest passes • 2 per month</li>
							<li>Complimentary towel service</li>
							<li>Member app access</li>
							<li>Community events</li>
						</ul>
					</div>
				</div>

				{plans.map((plan) => (
					<PriceCard
						planName={plan.planName}
						price={plan.price}
						priceSuffix={plan.priceSuffix}
						description={plan.description}
						features={plan.features}
						featured={plan.featured}
						buttonVariant={plan.buttonVariant}
						primaryActionLabel={plan.primaryActionLabel}
						className='border-0 p-0 bg-surface rounded-2xl'
						key={plan.planName}
					/>
				))}
			</div>
		</Section>
	);
}

export default Membership;
