function Section({ children, className = '', ...props }) {
	return (
		<section
			className={[
				'py-16 md:py-20 lg:py-24 mx-auto w-full max-w-7xl px-4 sm:px-6 xl:px-8',
				className,
			].join(' ')}
			{...props}>
			{children}
		</section>
	);
}

export default Section;
