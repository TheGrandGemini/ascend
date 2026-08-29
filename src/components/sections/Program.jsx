import Section from '../layout/Section';
import Button from '../ui/Button';
import Image from '../ui/Image';
import { motion } from 'motion/react';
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
		<Section
			className='bg-surface'
			id='programs'>
			<div className='flex items-start justify-between gap-6'>
				<div className='flex-1 min-w-0'>
					<p className='mb-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#ff5a2b]'>
						Training Programs
					</p>
					<motion.h2
						className='max-w-130 text-[clamp(2.8rem,4vw,5rem)] font-bold leading-[0.9] tracking-[-0.07em] text-white'
						initial={{ y: 10, opacity: 0 }}
						whileInView={{ y: 0, opacity: 1 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 0.7 }}>
						Built around your objectives.
					</motion.h2>
				</div>

				<div className='shrink-0'>
					<Button
						variant='secondary'
						size='lg'
						type='button'
						as='button'>
						All Programs
					</Button>
				</div>
			</div>

			<div className='mt-8 grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
				{programs.map((program, index) => {
					return (
						<motion.article
							key={program.name}
							className={[
								'bg-background transform will-change-transform',
								index === 2 ? 'md:col-span-2 lg:col-span-1' : '',
							]}
							whileHover={{ scale: 1.03 }}
							whileTap={{ scale: 0.995 }}
							transition={{ duration: 0.18 }}>
							<div className={['h-75 w-auto md:h-87']}>
								<motion.div
									className='h-full w-full rounded-lg'
									initial={{ scale: 1, opacity: 0.85 }}
									viewport={{ once: true, amount: 0.25 }}
									transition={{ duration: 0.9 }}>
									<Image
										src={program.image}
										alt={program.title}
										className='h-full w-full object-cover grayscale-[0.04] contrast-[1.04]'
									/>
								</motion.div>
							</div>

							<motion.div
								className='space-y-5 px-5 py-5'
								initial={{ y: 8, opacity: 0 }}
								whileInView={{ y: 0, opacity: 1 }}
								viewport={{ once: true, amount: 0.25 }}
								transition={{ duration: 0.6 }}>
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
							</motion.div>
						</motion.article>
					);
				})}
			</div>
		</Section>
	);
}
export default Program;
