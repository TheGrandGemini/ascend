function Card({ children, className = '', ...props }) {
	return (
		<div
			className={[
				'rounded-lg border border-border bg-surface p-6',
				className,
			].join(' ')}
			{...props}>
			{children}
		</div>
	);
}

export function CardHeader({ children, className = '', ...props }) {
	return (
		<div
			className={['mb-4', className].join(' ')}
			{...props}>
			{children}
		</div>
	);
}

export function CardContent({ children, className = '', ...props }) {
	return (
		<div
			className={className}
			{...props}>
			{children}
		</div>
	);
}

export function CardFooter({ children, className = '', ...props }) {
	return (
		<div
			className={['mt-4 border-t border-border pt-4', className].join(' ')}
			{...props}>
			{children}
		</div>
	);
}

export default Card;
