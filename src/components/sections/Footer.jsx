import Logo from '../ui/Logo';
import exterior from '../../assets/09_exterior.png';

function Footer() {
	return (
		<footer className='text-primary'>
			{/* Top full-width image banner */}
			<div
				className='w-full h-48 sm:h-64 md:h-80 lg:h-96 bg-cover bg-center relative'
				style={{ backgroundImage: `url(${exterior})` }}>
				<div
					className='absolute inset-0 bg-black/50'
					aria-hidden='true'
				/>
			</div>

			<div className='relative z-10 py-12 mx-auto w-full max-w-7xl px-4 sm:px-6 xl:px-8'>
				<div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
					<div className='flex flex-col items-start'>
						<Logo
							size='sm'
							className='mb-6'
						/>

						<p className='text-body-s text-primary'>
							Premium Performance Club
							<br />
							Amsterdam, Netherlands
						</p>

						<div className='mt-6'>
							<p className='text-overline text-muted mb-2'>HOURS</p>
							<p className='text-body-s text-white/60'>Mon–Fri 05:00–23:00</p>
							<p className='text-body-s text-white/60'>Sat–Sun 07:00–21:00</p>
							<p className='text-body-s text-white/60'>
								Public Holidays 08:00–18:00
							</p>
						</div>
					</div>

					<div className='mt-5'>
						<p className='text-overline text-muted mb-4'>PROGRAMS</p>
						<ul className='space-y-3 text-body-s text-white/70'>
							<li>
								<a href='#'>Power Development</a>
							</li>
							<li>
								<a href='#'>Metabolic Capacity</a>
							</li>
							<li>
								<a href='#'>Athletic Base</a>
							</li>
							<li>
								<a href='#'>Recovery Protocol</a>
							</li>
							<li>
								<a href='#'>Athletic Testing</a>
							</li>
						</ul>
					</div>

					<div className='mt-5'>
						<p className='text-overline text-muted mb-4'>MEMBERSHIP</p>
						<ul className='space-y-3 text-body-s text-white/70'>
							<li>
								<a href='#'>Foundation</a>
							</li>
							<li>
								<a href='#'>Performance</a>
							</li>
							<li>
								<a href='#'>Corporate</a>
							</li>
							<li>
								<a href='#'>Student Access</a>
							</li>
							<li>
								<a href='#'>Gift Membership</a>
							</li>
						</ul>
					</div>

					<div className='mt-5'>
						<p className='text-overline text-muted mb-4'>FACILITY</p>
						<ul className='space-y-3 text-body-s text-white/70'>
							<li>
								<a href='#'>Training Floor</a>
							</li>
							<li>
								<a href='#'>Recovery Suite</a>
							</li>
							<li>
								<a href='#'>Assessment Lab</a>
							</li>
							<li>
								<a href='#'>Nutrition Studio</a>
							</li>
							<li>
								<a href='#'>Member Lounge</a>
							</li>
						</ul>
					</div>
				</div>

				<div className='mt-8 border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4'>
					<p className='text-body-s text-white/60'>
						© 2025 ASCEND Performance Club B.V. All rights reserved.
					</p>

					<div className='flex gap-6 text-body-s text-white/60'>
						<a
							href='#'
							className='hover:text-white'>
							Privacy Policy
						</a>
						<a
							href='#'
							className='hover:text-white'>
							Terms of Use
						</a>
						<a
							href='#'
							className='hover:text-white'>
							Cookie Settings
						</a>
						<a
							href='#'
							className='hover:text-white'>
							Careers
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
