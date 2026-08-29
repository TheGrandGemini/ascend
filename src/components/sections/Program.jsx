import Section from '../layout/Section';
import Button from '../ui/Button';
import Image from '../ui/Image';
import trainerCoaching from '../../assets/03_trainer_coaching.png';
import strengthTraining from '../../assets/04_strength_training.png';
import recovery from '../../assets/05_recovery.png';

const programs = [
	{
		name: 'Strength',
		title: 'Power Development',
		description:
			'Build maximal strength through progressive overload and compound movement architecture designed for long-term athletic output.',
		level: 'ADVANCED',
		duration: '12 Weeks',
		frequency: '4x/Week',
		image: trainerCoaching,
	},
	{
		name: 'Conditioning',
		title: 'Metabolic Capacity',
		description:
			'Raise your lactate threshold and expand your work capacity through structured aerobic and anaerobic conditioning protocols.',
		level: 'INTERMEDIATE',
		duration: '8 Weeks',
		frequency: '5x/Week',
		image: strengthTraining,
	},
	{
		name: 'Foundation',
		title: 'Athletic Base',
		description:
			'Develop the structural strength, movement quality, and conditioning base required for advanced performance programming.',
		level: 'ALL LEVELS',
		duration: '6 Weeks',
		frequency: '3x/Week',
		image: recovery,
	},
];

function Program() {
	return (
		<Section className='bg-surface'>
			<div className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
				<div>
					<p className='mb-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#ff5a2b]'>
						Training Programs
					</p>
					<h2 className='max-w-130 text-[clamp(2.8rem,4vw,5rem)] font-bold leading-[0.9] tracking-[-0.07em] text-white'>
						Built around your objectives.
					</h2>
				</div>

				<Button
					variant='secondary'
					size='lg'
					type='button'
					as='button'>
					All Programs
				</Button>
			</div>

			<div className='mt-8 grid gap-4 md:grid-cols-3'>
				{programs.map((program) => {
					return (
						<article
							key={program.name}
							className={[' bg-background md:col-span-1']}>
							<div className={['h-75 md:h-87']}>
								<Image
									src={program.image}
									alt={program.title}
									className='h-full w-full object-cover grayscale-[0.04] contrast-[1.04]'
								/>
							</div>

							<div className='space-y-5 px-5 py-5'>
								<div className='flex items-center justify-between gap-4'>
									<p className='text-overline text-faint font-semibold'>
										{program.name}
									</p>
									{
										<span className='text-overline text-faint font-normal'>
											{program.level}
										</span>
									}
								</div>

								<div className='space-y-3'>
									<h3
										className={[
											'text-heading-3 text-primary',
											'text-[clamp(2rem,2.2vw,2.7rem)]',
										]}>
										{program.title}
									</h3>
									<p className='w-full text-body-s text-muted'>
										{program.description}
									</p>
								</div>

								<div className='flex justify-between'>
									<div className=' flex items-center justify-between gap-4'>
										<div className='pb-3 md:pb-0'>
											<p className=' text-faint text-body-s '>Duration</p>
											<p className='text-overline text-primary font-bold mt-1.5'>
												{program.duration}
											</p>
										</div>

										<div className='pb-3 md:pb-0'>
											<p className='text-faint text-body-s'>Frequency</p>
											<p className='text-overline text-primary font-bold mt-1.5'>
												{program.frequency}
											</p>
										</div>
									</div>

									<Button
										type='button'
										variant='ghost'
										size='md'
										as='button'>
										Explore
									</Button>
								</div>
							</div>
						</article>
					);
				})}
			</div>
		</Section>
	);
}
export default Program;
