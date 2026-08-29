import { useState, useRef, useEffect } from 'react';
import Section from '../layout/Section';
import Container from '../ui/Container';
import Button from '../ui/Button';

const faqs = [
	{
		question: 'What happens during the initial assessment?',
		answer:
			'You will complete a movement and performance screening, a short questionnaire about goals and history, and baseline testing so we can personalise your programme.',
	},
	{
		question: 'Are there long-term contracts or lock-in periods?',
		answer:
			'No. Memberships are monthly with a 30-day notice period for cancellation — no long-term lock-ins.',
	},
	{
		question: 'What is the difference between Foundation and Performance?',
		answer:
			'Foundation provides full facility access and group programming; Performance adds personalised programming, quarterly 1:1 coaching reviews, and priority booking.',
	},
	{
		question: "I'm not a competitive athlete. Is ASCEND right for me?",
		answer:
			'Yes. ASCEND supports all levels — we offer scalable programmes and coaching to help recreational and competitive members alike.',
	},
	{
		question: 'How do I start?',
		answer:
			'Sign up via the website or contact us to book an initial assessment. We will onboard you and set up your programme.',
	},
];

function AccordionItem({ faq, isOpen, onToggle, id }) {
	const contentRef = useRef(null);
	const [maxH, setMaxH] = useState('0px');

	useEffect(() => {
		if (contentRef.current) {
			setMaxH(isOpen ? `${contentRef.current.scrollHeight}px` : '0px');
		}
	}, [isOpen]);

	return (
		<div className='border-b border-border'>
			<button
				onClick={onToggle}
				aria-expanded={isOpen}
				aria-controls={`faq-panel-${id}`}
				className='w-full flex items-center justify-between py-6 text-left'>
				<p className='text-[18px] text-white/70'>{faq.question}</p>

				<span
					className={`ml-4 h-6 w-6 flex items-center justify-center text-white/40 transition-transform duration-300 ${
						isOpen ? 'rotate-45' : 'rotate-0'
					}`}>
					+
				</span>
			</button>

			<div
				id={`faq-panel-${id}`}
				ref={contentRef}
				style={{ maxHeight: maxH, transition: 'max-height 350ms ease' }}
				className='overflow-hidden'>
				<div className='px-0 pb-6 text-[14px] leading-6 text-white/70'>
					{faq.answer}
				</div>
			</div>
		</div>
	);
}

function FAQ() {
	const [openIndex, setOpenIndex] = useState(null);

	function toggleIndex(i) {
		setOpenIndex((prev) => (prev === i ? null : i));
	}

	return (
		<Section className='bg-surface'>
			<Container>
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-start'>
					<div className='max-w-xs'>
						<p className='text-overline tracking-[0.18em] text-accent'>FAQ</p>

						<h2 className='mt-3 text-[clamp(2.1rem,4vw,4rem)] font-bold leading-[0.95] tracking-[-0.06em] text-white'>
							Common
							<br />
							questions.
						</h2>

						<p className='mt-6 text-body-s text-white/70'>
							Can't find what you're looking for?
							<br />
							Reach us directly.
						</p>

						<Button
							variant='secondary'
							className='mt-6'>
							CONTACT US
						</Button>
					</div>

					<div className='space-y-0'>
						{faqs.map((faq, i) => (
							<AccordionItem
								key={faq.question}
								id={i}
								faq={faq}
								isOpen={openIndex === i}
								onToggle={() => toggleIndex(i)}
							/>
						))}
					</div>
				</div>
			</Container>
		</Section>
	);
}

export default FAQ;
