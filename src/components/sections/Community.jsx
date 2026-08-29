import Section from '../layout/Section';
import Image from '../ui/Image';
import community from '../../assets/06_community.png';

const stats = [
	{ value: '847', label: 'Members trained this week' },
	{ value: '12', label: 'Sessions running right now' },
	{ value: '4.9', label: 'Average session rating' },
];

function Community() {
	return (
		<Section className='bg-background'>
			<div className='grid items-center gap-8 lg:grid-cols-[1.02fr_1.08fr] lg:gap-12'>
				<div className='max-w-140 flex flex-col justify-between gap-10'>
					<div className='mb-6 flex items-center gap-3'>
						<span className='h-2.5 w-2.5 rounded-full bg-accent' />
						<p className='text-overline tracking-[0.16em] text-accent'>
							Live now
						</p>
					</div>

					<div className='flex flex-col gap-2'>
						<p className='text-overline tracking-[0.18em] text-primary/60'>
							Session activity
						</p>

						<h2 className='mt-4 text-[clamp(3rem,5vw,6rem)] font-bold leading-[0.88] tracking-[-0.07em] text-primary'>
							The standard
							<br />
							never drops.
						</h2>
					</div>

					<div className='mt-8 border-t border-border'>
						{stats.map((stat) => (
							<div
								key={stat.label}
								className='flex items-center justify-between gap-8 border-b border-border py-4'>
								<p className='text-[clamp(2.3rem,4vw,4.3rem)] font-bold leading-none tracking-[-0.06em] text-accent'>
									{stat.value}
								</p>
								<p className='text-right text-body-s text-primary/70'>
									{stat.label}
								</p>
							</div>
						))}
					</div>
				</div>

				<div className='flex justify-center lg:justify-end'>
					<div className='relative  h-105 w-auto max-w-140 overflow-hidden border border-border bg-surface md:h-125 lg:h-175'>
						<Image
							src={community}
							alt='Training community at Ascend'
							className='h-full w-full object-cover grayscale-[0.08] brightness-[0.72] contrast-[1.05]'
						/>
					</div>
				</div>
			</div>
		</Section>
	);
}

export default Community;
