function Image({
	src,
	alt = '',
	className = '',
	objectFit = 'cover',
	radius = 'default',
	...props
}) {
	const radiusMap = {
		default: 'rounded-[8px]',
		none: 'rounded-none',
		full: 'rounded-full',
	};

	const objectFitMap = {
		cover: 'object-cover',
		contain: 'object-contain',
		fill: 'object-fill',
		none: 'object-none',
	};

	return (
		<img
			src={src}
			alt={alt}
			className={[
				'block h-full w-full',
				objectFitMap[objectFit] || 'object-cover',
				radiusMap[radius] || radiusMap.default,
				className,
			].join(' ')}
			{...props}
		/>
	);
}

export default Image;
