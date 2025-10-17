import React, { useState } from 'react';
import style from './style.module.css'

interface QuestionItemProps {
	question: string;
	answer: string;
  }
  
  const QuestionItem: React.FC<QuestionItemProps> = ({ question, answer }) => {
	const [showAnswer, setShowAnswer] = useState(false);
	const [arrowDirection, setArrowDirection] = useState(false);
	return (
		
			<div className={style.question_item}>
				<div className={style.text_item}>
					<h3>{question}</h3>
					<p className={showAnswer ? style.answerShow : style.answerHide}>{answer}</p>
				</div>
				<div className={style.button_item} onClick={() => setArrowDirection(!arrowDirection)}>
					<button className={arrowDirection ? style.arrowUp : style.arrowDown} onClick={() => setShowAnswer(!showAnswer)}></button>
				</div>
			</div>	
	);
  };
  
  
  const Faq: React.FC = () => {
	const questions = [
	  {
		question: 'What type of photography do you specialize in?',
		answer: 'I specialize in portrait, landscape, and event photography, capturing moments that tell unique stories.',
	  },
	  {
		question: 'How can I book a photography session with you?',
		answer: 'You can book a session by contacting me through my website or email.',
	  },
	  {
		question: 'What equipment do you use for your photography?',
		answer: 'I use a variety of equipment, including professional cameras, lenses, lighting, and editing software.',
	  },
	  {
		question: 'Can I request a specific location for a photoshoot?',
		answer: 'Yes, you can request a specific location, and I am happy to scout out new places!',
	  },
	  {
		question: 'What is your editing process like?',
		answer: 'My editing process involves enhancing colors, adjusting lighting, and removing imperfections, while maintaining a natural look.',
	  },
	  {
		question: 'Are digital files included in your photography packages?',
		answer: 'Yes, high-resolution digital files are included in all my packages.',
	  },
	  {
		question: 'Do you offer prints of your photographs?',
		answer: 'Yes, I offer a variety of print options, including canvases, albums, and more.',
	  },
	  {
		question: 'How long does it take to receive the edited photos after a session?',
		answer: 'Typically, you will receive your edited photos within 2-3 weeks of your session.',
	  },
	];
  
	return (
	  <section className={style.faq_container}>
		<div className={style.faq_header}>
		  <div className={style.header_text}>
			<p>FAQ’s</p>
			<h2>Frequently Asked Questions</h2>
		  </div>
		</div>
		<div className={style.quenstion_container}>
			{questions.map((item, index) => (
					<QuestionItem key={index} question={item.question} answer={item.answer} />
			))}
		</div>
	  </section>
	);
  };
  
  export default Faq;