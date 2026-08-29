import Section from '../layout/Section';
import Image from '../ui/Image';
import placeholderImage from '../../assets/02_gym_interior_01.png';

const metrics = [
	{ value: '94%', label: 'Member retention rate' },
	{ value: '6x', label: 'Avg. strength improvement' },
];

function Differenciator() {
	return (
		<Section className='bg-background'>
			<div className='grid min-h-180 items-center gap-10 lg:grid-cols-[1.02fr_1.12fr] lg:gap-16'>
				<div className='max-w-140'>
					<p className='mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#ff5a2b]'>
						The Ascend Difference
					</p>

					<h2 className='max-w-107 text-[clamp(2.9rem,4vw,5.2rem)] font-bold leading-[0.9] tracking-[-0.065em] text-white'>
						Performance is a discipline, not a destination.
					</h2>

					<p className='mt-7 max-w-130 text-[17px] leading-[1.7] text-white/70'>
						Most facilities measure success in square footage. We measure it in
						output. Every element of ASCEND — from programming architecture to
						spatial design — exists to eliminate distraction and maximise
						performance.
					</p>

					<div className='mt-8 flex gap-10 sm:gap-14'>
						{metrics.map((metric) => (
							<div key={metric.label}>
								<p className='text-[clamp(2.6rem,3vw,4.4rem)] font-bold leading-none tracking-[-0.06em] text-[#ff5a2b]'>
									{metric.value}
								</p>
								<p className='mt-2 text-[12px] uppercase tracking-[0.08em] text-white/65'>
									{metric.label}
								</p>
							</div>
						))}
					</div>

					<div className='mt-9'>
						<button
							type='button'
							className='inline-flex items-center justify-center rounded-md border border-white/20 bg-transparent px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/5'>
							Our methodology
						</button>
					</div>
				</div>

				<div className='relative'>
					<div className='flex h-150 w-full flex-col  lg:h-160'>
						<Image
							src={placeholderImage}
							alt='Placeholder gym interior'
							className='h-full w-full object-cover opacity-100'
						/>
						<div className='flex items-center justify-between px-2 py-1 text-[10px] uppercase tracking-[0.25em] text-faint'>
							<span>Training Environment</span>
							<span>Amsterdam, NL</span>
						</div>
					</div>
				</div>
			</div>
		</Section>
	);
}

export default Differenciator;
