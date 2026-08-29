import Section from '../layout/Section';
import Image from '../ui/Image';
import Button from '../ui/Button';
import { motion } from 'framer-motion';
import trainerCoaching from '../../assets/03_trainer_coaching.png';
import strengthTraining from '../../assets/04_strength_training.png';

const coaches = [
	{
		name: 'Sofia Andersen',
		specialty: 'Olympic Lifting · Strength Programming',
		label: 'Head of performance',
	},
	{
		name: 'Marcus Reid',
		specialty: 'Endurance · Sports Science',
		label: 'Metabolic conditioning',
	},
	{
		name: 'Yuki Tanaka',
		specialty: 'Movement Quality · Rehabilitation',
		label: 'Athletic development',
	},
];

function Coaching() {
	return (
		<Section
			className='bg-surface'
			id='coaches'>
			<div className='grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16'>
				<div className='flex justify-between items-center gap-1'>
					<motion.div
						className='h-105 w-auto '
						initial={{ x: -16, opacity: 0 }}
						whileInView={{ x: 0, opacity: 1 }}
						whileHover={{
							scale: 1.05,
							boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
						}}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 0.9, scale: { duration: 0.18 } }}>
						<Image
							src={strengthTraining}
							alt='Ascend training floor'
							className='h-full w-full object-cover grayscale-[0.12] brightness-[0.82] contrast-[1.05] rounded-none'
						/>
					</motion.div>

					<motion.div
						className='h-75 w-auto hidden md:block'
						initial={{ x: 16, opacity: 0 }}
						whileInView={{ x: 0, opacity: 1 }}
						whileHover={{
							scale: 1.05,
							boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
						}}
						viewport={{ once: true, amount: 0.25 }}
						transition={{
							duration: 0.9,
							delay: 0.06,
							scale: { duration: 0.18 },
						}}>
						<Image
							src={trainerCoaching}
							alt='Lifestyle and performance detail'
							className='h-full w-full object-cover grayscale-[0.08] brightness-[0.8] contrast-[1.08] rounded-none'
						/>
					</motion.div>
				</div>

				<div className='max-w-140'>
					<p className='mb-5 text-overline tracking-[0.26em] text-accent'>
						Expert coaching
					</p>

					<motion.h2
						className='text-[clamp(2.8rem,4vw,5rem)] font-bold leading-[0.9] tracking-[-0.07em] text-primary'
						initial={{ y: 10, opacity: 0 }}
						whileInView={{ y: 0, opacity: 1 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 0.7 }}>
						Guided by the
						<br />
						best in the field.
					</motion.h2>

					<motion.p
						className='mt-6 max-w-140 text-body-m leading-[1.8] text-primary/70'
						initial={{ y: 8, opacity: 0 }}
						whileInView={{ y: 0, opacity: 1 }}
						viewport={{ once: true, amount: 0.2 }}
						transition={{ duration: 0.7, delay: 0.06 }}>
						Every ASCEND coach holds elite-level credentials in their
						discipline. They don't just supervise sessions — they architect
						programmes, track progress, and hold you to a standard you wouldn't
						hold yourself to.
					</motion.p>
				</div>
			</div>

			<div className='mt-8 border-t border-border'>
				<div className='mx-auto w-full max-w-7xl px-4 sm:px-6 xl:px-8'>
					{coaches.map((coach, i) => (
						<motion.div
							key={coach.name}
							className='flex items-center justify-between gap-5 border-b border-border py-4'
							initial={{ x: i % 2 === 0 ? -24 : 24, opacity: 0 }}
							whileInView={{ x: 0, opacity: 1 }}
							whileHover={{ scale: 1.02 }}
							viewport={{ once: true, amount: 0.2 }}
							transition={{
								duration: 0.7,
								delay: 0.04 * i,
								scale: { duration: 0.12 },
							}}>
							<div>
								<p className='text-heading-3 text-primary'>{coach.name}</p>
								<p className='mt-1 text-body-s text-muted'>{coach.specialty}</p>
							</div>
							<p className='text-overline text-faint uppercase tracking-[0.12em]'>
								{coach.label}
							</p>
						</motion.div>
					))}

					<div className='mt-8 text-muted'>
						<Button
							as='button'
							type='button'
							variant='secondary'
							size='md'
							className='text-muted'>
							Meet the coaches
						</Button>
					</div>
				</div>
			</div>
		</Section>
	);
}

export default Coaching;
