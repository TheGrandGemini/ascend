function Video({
	src,
	poster,
	title = 'Video preview',
	autoPlay = true,
	muted = true,
	loop = true,
	playsInline = true,
	controls = false,
	className = '',
	...props
}) {
	return (
		<video
			className={[
				'block h-full w-full object-cover rounded-lg',
				className,
			].join(' ')}
			autoPlay={autoPlay}
			muted={muted}
			loop={loop}
			playsInline={playsInline}
			controls={controls}
			poster={poster}
			aria-label={title}
			{...props}>
			{src ? <source src={src} /> : null}
		</video>
	);
}

export default Video;
