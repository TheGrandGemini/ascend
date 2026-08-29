import Button from '../ui/Button';
import { motion } from 'motion/react';
import Video from '../ui/Video';
import heroPoster from '../../assets/02_gym_interior_01.png';
import heroVideo from '../../assets/01_hero_video.mp4';

function Hero() {
	return (
		<section className='relative isolate h-screen w-full overflow-hidden bg-background'>
			{/* Background Video */}
			<div className='absolute inset-0'>
				<Video
					src={heroVideo}
					poster={heroPoster}
					title='Ascend gym interior background video'
					autoPlay
					muted
					loop
					playsInline
					className='h-full w-full object-cover grayscale-[0.15] brightness-[0.32] contrast-[1.08]'
				/>
			</div>

			{/* Overlay */}
			<div className='absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,19,0.1),rgba(17,17,19,0.52))]' />

			{/* Hero Content */}
			<div className='relative z-10 flex h-full w-full items-center justify-center px-6 sm:px-8'>
				<div className='flex w-full max-w-245 flex-col items-center'>
					{/* Eyebrow */}
					<p className='mb-6 w-full text-left text-overline tracking-[0.18em] text-muted sm:text-body-s'>
						Premium Performance Club — Est. 2019
					</p>

					{/* Heading */}
					<motion.h1
						className='w-full text-left text-[clamp(3.4rem,7vw,10rem)] font-black leading-none tracking-tight text-primary'
						initial={{ y: 12, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ duration: 0.8, ease: 'ease-out' }}>
						<span className='block'>Where Elite</span>
						<span className='block'>Performance</span>
						<span className='block'>Begins</span>
					</motion.h1>

					{/* Description */}
					<div className='mt-8 w-full max-w-140 self-start'>
						<p className='text-left text-body-s leading-[1.6] text-primary sm:text-body-m'>
							A premium training environment engineered for serious athletes.
							Science-backed. Coach-led. Results-driven.
						</p>
					</div>

					{/* CTA */}
					<div className='mt-9 flex w-full justify-start'>
						<Button
							variant='primary'
							size='lg'
							className='h-14 min-w-65 px-7 text-[14px] font-semibold uppercase tracking-[0.08em] sm:text-[16px]'>
							Begin Your Assessment
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
}

export default Hero;
