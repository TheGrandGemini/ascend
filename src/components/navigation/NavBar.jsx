import Logo from '../ui/Logo';
import Button from '../ui/Button';

const navLinks = [
	{ label: 'Programs', href: '#programs' },
	{ label: 'Membership', href: '#membership' },
	{ label: 'Coaches', href: '#coaches' },
	{ label: 'Facility', href: '#facility' },
];

const NavBar = () => {
	const handleNavClick = (e, href) => {
		// allow cmd/ctrl click and new-tab behavior
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
		e.preventDefault();
		const id = href.replace(/^#/, '');
		const el = document.getElementById(id);
		if (el) {
			const header = document.querySelector('header');
			const headerOffset = header ? header.offsetHeight : 0;
			const top =
				el.getBoundingClientRect().top + window.pageYOffset - headerOffset - 8; // small gap
			window.scrollTo({ top, behavior: 'smooth' });
		}
	};

	return (
		<header className='fixed inset-x-0 top-0 z-20 px-4 pt-4 sm:px-6 lg:px-8'>
			<div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-4 backdrop-blur-sm rounded-full sm:px-6'>
				<Logo size='sm' />

				<nav
					aria-label='Main navigation'
					className='hidden md:block'>
					<ul className='flex items-center gap-7'>
						{navLinks.map((link) => (
							<li key={link.label}>
								<a
									href={link.href}
									onClick={(e) => handleNavClick(e, link.href)}
									className='inline-flex items-center rounded-md px-1 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted transition-colors duration-250 ease-out hover:text-primary active:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'>
									{link.label}
								</a>
							</li>
						))}
					</ul>
				</nav>

				<Button
					variant='primary'
					size='md'
					as='button'
					type='button'
					className='h-11 px-5 text-sm sm:h-12 sm:px-6'>
					Live Now
				</Button>
			</div>
		</header>
	);
};

export default NavBar;
