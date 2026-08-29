function Divider({ className = '', ...props }) {
	return (
		<div
			className={['h-px w-full border-t border-border', className].join(' ')}
			{...props}
		/>
	);
}

export default Divider;
