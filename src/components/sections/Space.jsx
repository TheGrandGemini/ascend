import Section from '../layout/Section';
import Image from '../ui/Image';
import community from '../../assets/06_community.png';
import reception from '../../assets/07_reception.png';
import lifestyle from '../../assets/08_lifestyle_detail.png';

const features = [
	{
		title: 'Training Floor',
		detail: '1,400 sq m open performance space',
	},
	{
		title: 'Recovery Suite',
		detail: 'Contrast therapy, sauna, manual therapy',
	},
	{
		title: 'Assessment Lab',
		detail: 'Force plates, VO2 testing, biometrics',
	},
	{
		title: 'Coaching Studio',
		detail: 'Private 1:1 and small group sessions',
	},
];

function Space() {
	return (
		<Section className='bg-background'>
			<div className='flex flex-col gap-5 md:flex-row md:items-end md:justify-between'>
				<div>
					<p className='mb-4 text-overline tracking-[0.26em] text-accent'>
						The Space
					</p>
					<h2 className='max-w-140 text-[clamp(2.8rem,4vw,5rem)] font-bold leading-[0.9] tracking-[-0.07em] text-primary'>
						Built for output.
						<br />
						Designed for
						<br />
						discipline.
					</h2>
				</div>

				<div className='pt-1 md:max-w-105 lg:max-w-140 lg:pt-3'>
					<p className='text-body-m leading-[1.8] text-primary/70'>
						2,800 square metres of purpose-built training space. Every detail —
						from sightlines to acoustics — engineered to focus the mind and
						elevate performance. No mirrors for vanity. Every surface for
						function.
					</p>
				</div>
			</div>

			<div className='mt-8 flex gap-1 bg-surface md:mt-8 lg:gap-1'>
				<div className='h-62.5 w-1/2 overflow-hidden md:h-80 lg:h-105'>
					<Image
						src={community}
						alt='Community training space'
						className='h-full w-full object-cover'
					/>
				</div>

				<div className='flex w-1/2 flex-col gap-1'>
					<div className='h-30 overflow-hidd39 lg:h-51.5'>
						<Image
							src={reception}
							alt='Reception area'
							className='h-full w-full object-cover'
						/>
					</div>
					<div className='h-30 overflow-hidden md:h-39 lg:h-51.5'>
						<Image
							src={lifestyle}
							alt='Lifestyle detail'
							className='h-full w-full object-cover'
						/>
					</div>
				</div>
			</div>

			<div className='mt-1.5 grid border-y border-border md:grid-cols-4'>
				{features.map((feature) => (
					<div
						key={feature.title}
						className='border-border px-5 py-5 md:border-r md:last:border-r-0'>
						<p className='text-[11px] font-semibold uppercase tracking-[0.18em] text-primary'>
							{feature.title}
						</p>
						<p className='mt-3 text-body-s text-muted'>{feature.detail}</p>
					</div>
				))}
			</div>

			<div className='mt-4 grid gap-2 border border-border md:hidden'>
				{features.map((feature) => (
					<div
						key={feature.title}
						className='border-b border-border px-4 py-4 last:border-b-0'>
						<p className='text-[11px] font-semibold uppercase tracking-[0.18em] text-primary'>
							{feature.title}
						</p>
						<p className='mt-2 text-body-s text-muted'>{feature.detail}</p>
					</div>
				))}
			</div>
		</Section>
	);
}

export default Space;
