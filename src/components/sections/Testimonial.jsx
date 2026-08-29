import Section from '../layout/Section';
import Image from '../ui/Image';
import { motion } from 'framer-motion';
import member01 from '../../assets/10_testimonial_member_01.png';
import member02 from '../../assets/11_testimonial_member_02.png';

const testimonials = [
	{
		quote:
			'ASCEND didn’t just improve my numbers, it fundamentally changed how I approach performance. The methodology is unlike anything I’ve encountered in fifteen years of competitive sport.',
		name: 'James Karimi',
		meta: 'Elite member · 5 years',
		result: '+34% Strength Output',
		resultMeta: 'In 6 months',
		image: member01,
	},
	{
		quote:
			'I came for the equipment. I stayed for the coaching. Three years later, I’m a different athlete. The standard they hold you to is exactly what serious training requires.',
		name: 'Elena Brandt',
		meta: 'Performance member · 2 years',
		result: 'First competitive podium',
		resultMeta: '2024',
		image: member02,
	},
];

function Testimonial() {
	return (
		<Section className='bg-surface'>
			<div className='mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
				<div>
					<p className='text-overline tracking-[0.18em] text-accent'>
						Member results
					</p>
					<h2 className='mt-3 max-w-130 text-[clamp(2.8rem,4vw,5rem)] font-bold leading-[0.9] tracking-[-0.07em] text-primary'>
						The proof is
						<br />
						in the output.
					</h2>
				</div>

				<p className='text-overline tracking-[0.18em] text-primary/60'>
					Verified testimonials
				</p>
			</div>

			<div className='space-y-5'>
				{testimonials.map((item, index) => {
					const isImageLeft = index === 0;

					return (
						<motion.article
							key={item.name}
							className='overflow-hidden bg-background'
							initial={{ y: 12, opacity: 0 }}
							whileInView={{ y: 0, opacity: 1 }}
							viewport={{ once: true, amount: 0.2 }}
							whileHover={{ scale: 1.01 }}
							transition={{
								duration: 0.6,
								delay: index * 0.08,
								scale: { duration: 0.15 },
							}}>
							<div className='flex h-full flex-col p-5 sm:p-6 lg:p-8'>
								<div className='flex h-155 flex-col gap-6 md:flex-row md:items-stretch'>
									<motion.div
										className={[
											'overflow-hidden bg-surface',
											isImageLeft ? 'order-1 md:w-[45%]' : 'order-2 md:w-[45%]',
										].join(' ')}
										whileHover={{ scale: 1.05 }}
										transition={{ scale: { duration: 0.2 } }}>
										<Image
											src={item.image}
											alt={item.name}
											className='h-full w-full object-cover'
										/>
									</motion.div>

									<div
										className={[
											'flex flex-1 flex-col justify-evenly items-start gap-2',
											isImageLeft ? 'order-2' : 'order-1',
										].join(' ')}>
										<div className='mb-5'>
											<span className='inline-block h-5 w-5 rounded-xs bg-accent' />
										</div>
										<p className='max-w-141.25 text-[clamp(1.4rem,1.8vw,2rem)] font-normal leading-[1.3] tracking-[-0.04em] text-primary'>
											{item.quote}
										</p>

										<div className='mt-6 flex items-end justify-between gap-5 border-t border-border w-full pt-4'>
											<div className='flex items-center gap-3'>
												<div>
													<p className='text-body-m font-medium text-primary'>
														{item.name}
													</p>
													<p className='text-body-s text-muted'>{item.meta}</p>
												</div>
											</div>

											<div className='text-right'>
												<p className='text-overline tracking-[0.18em] text-faint'>
													Result
												</p>
												<p className='mt-1 text-[clamp(1rem,1.5vw,1.2rem)] font-semibold text-success'>
													{item.result}
												</p>
												<p className='text-body-s text-faint'>
													{item.resultMeta}
												</p>
											</div>
										</div>
									</div>
								</div>
							</div>
						</motion.article>
					);
				})}
			</div>
		</Section>
	);
}

export default Testimonial;
