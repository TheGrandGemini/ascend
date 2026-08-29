import Section from '../layout/Section';
import Image from '../ui/Image';
import Button from '../ui/Button';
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
		<Section className='bg-surface'>
			<div className='grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16'>
				<div className='flex justify-between items-center gap-1'>
					<div className=' h-105 w-auto '>
						<Image
							src={strengthTraining}
							alt='Ascend training floor'
							className='h-full w-full object-cover grayscale-[0.12] brightness-[0.82] contrast-[1.05] rounded-none'
						/>
					</div>

					<div className=' h-75 w-auto hidden md:block'>
						<Image
							src={trainerCoaching}
							alt='Lifestyle and performance detail'
							className='h-full w-full object-cover grayscale-[0.08] brightness-[0.8] contrast-[1.08] rounded-none'
						/>
					</div>
				</div>

				<div className='max-w-140'>
					<p className='mb-5 text-overline tracking-[0.26em] text-accent'>
						Expert coaching
					</p>

					<h2 className='text-[clamp(2.8rem,4vw,5rem)] font-bold leading-[0.9] tracking-[-0.07em] text-primary'>
						Guided by the
						<br />
						best in the field.
					</h2>

					<p className='mt-6 max-w-140 text-body-m leading-[1.8] text-primary/70'>
						Every ASCEND coach holds elite-level credentials in their
						discipline. They don't just supervise sessions — they architect
						programmes, track progress, and hold you to a standard you wouldn't
						hold yourself to.
					</p>

					<div className='mt-8 border-t border-border'>
						{coaches.map((coach) => (
							<div
								key={coach.name}
								className='flex items-center justify-between gap-5 border-b border-border py-4'>
								<div>
									<p className='text-heading-3 text-primary'>{coach.name}</p>
									<p className='mt-1 text-body-s text-muted'>
										{coach.specialty}
									</p>
								</div>
								<p className='text-overline text-faint uppercase tracking-[0.12em]'>
									{coach.label}
								</p>
							</div>
						))}
					</div>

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
