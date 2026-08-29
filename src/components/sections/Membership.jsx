import Section from '../layout/Section';
import PriceCard from '../ui/PriceCard';
import { motion } from 'framer-motion';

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
	const headingVariant = {
		hidden: { y: 12, opacity: 0 },
		visible: { y: 0, opacity: 1 },
	};
	const listVariant = {
		hidden: {},
		visible: { transition: { staggerChildren: 0.12 } },
	};
	const itemVariant = {
		hidden: { y: 8, opacity: 0 },
		visible: { y: 0, opacity: 1, transition: { duration: 0.45 } },
	};
	return (
		<Section
			className='bg-background'
			id='membership'>
			<div className='grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-[0.96fr_1.04fr_1.04fr] md:items-start lg:items-start'>
				<div className='pt-4 lg:pt-6 md:col-span-2 lg:col-span-1'>
					<p className='text-overline tracking-[0.18em] text-accent'>
						Membership
					</p>

					<div className='flex flex-col justify-between gap-3'>
						<motion.h2
							variants={headingVariant}
							initial='hidden'
							whileInView='visible'
							viewport={{ once: true, amount: 0.25 }}
							transition={{ duration: 0.7 }}
							className='mt-4 text-heading-1 font-bold leading-[0.88] tracking-[-0.07em] text-primary'>
							One commitment.
							<br />
							Every advantage.
						</motion.h2>

						<motion.p
							variants={headingVariant}
							initial='hidden'
							whileInView='visible'
							viewport={{ once: true, amount: 0.25 }}
							transition={{ duration: 0.6, delay: 0.05 }}
							className='text-muted text-body-s'>
							No annual contracts. No initiation fees. Cancel with 30 days
							notice.
						</motion.p>
					</div>

					<div className='mt-8 border-t border-border pt-6'>
						<motion.ul
							variants={listVariant}
							initial='hidden'
							whileInView='visible'
							viewport={{ once: true, amount: 0.2 }}
							className='space-y-3 text-left text-body-s text-faint'>
							<motion.li variants={itemVariant}>
								All memberships include
							</motion.li>
							<motion.li variants={itemVariant}>
								Guest passes • 2 per month
							</motion.li>
							<motion.li variants={itemVariant}>
								Complimentary towel service
							</motion.li>
							<motion.li variants={itemVariant}>Member app access</motion.li>
							<motion.li variants={itemVariant}>Community events</motion.li>
						</motion.ul>
					</div>
				</div>
				{plans.map((plan, idx) => (
					<motion.div
						key={plan.planName}
						initial={{ x: 16, opacity: 0 }}
						whileInView={{ x: 0, opacity: 1 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 0.85, delay: 0.12 * idx }}
						whileHover={{ scale: 1.02 }}>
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
						/>
					</motion.div>
				))}
			</div>
		</Section>
	);
}

export default Membership;
