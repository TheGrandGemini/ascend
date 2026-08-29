import Section from '../layout/Section';
import Container from '../ui/Container';
import Button from '../ui/Button';

function CTA() {
	return (
		<Section className='bg-background py-20'>
			<Container>
				<div className='max-w-3xl mx-auto text-center px-6'>
					<p className='text-overline tracking-[0.18em] text-muted uppercase'>
						BEGIN TODAY
					</p>

					<h2 className='mt-6 text-[clamp(2.6rem,6vw,6rem)] font-bold leading-[0.9] tracking-[-0.03em] text-white'>
						READY TO RAISE
						<br />
						YOUR STANDARD?
					</h2>

					<p className='mt-6 text-body-s text-white/70'>
						Book your complimentary assessment.
						<br />
						No commitment required.
					</p>

					<div className='mt-10 flex justify-center'>
						<Button
							variant='primary'
							size='lg'
							className='h-14 px-8 text-[13px] font-semibold uppercase tracking-widest bg-accent text-background'>
							BEGIN YOUR ASSESSMENT
						</Button>
					</div>
				</div>
			</Container>
		</Section>
	);
}

export default CTA;
