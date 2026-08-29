function Stat({ value, label, className = '', ...props }) {
	return (
		<div
			className={['space-y-2', className].join(' ')}
			{...props}>
			<div className='font-display text-stat-l text-primary tabular-nums'>
				{value}
			</div>
			<div className='text-body-s text-muted'>{label}</div>
		</div>
	);
}

export default Stat;
