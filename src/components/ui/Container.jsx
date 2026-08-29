function Container({ children, className = '', ...props }) {
	return (
		<div
			className={[
				'mx-auto w-full max-w-7xl px-4 sm:px-6 xl:px-8',
				className,
			].join(' ')}
			{...props}>
			{children}
		</div>
	);
}

export default Container;
