import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';

const FaqItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className={`faq-item ${isOpen ? 'active' : ''}`}>
            <div className="faq-header" onClick={() => setIsOpen(!isOpen)}>
                <h3 className="faq-question">{question}</h3>
                <div className="faq-toggle-icon">
                    <FiPlus size={20} />
                </div>
            </div>

            {/* isOpen이 true일 때만 설명(answer)이 보임 */}
            {isOpen && (
                <div className="faq-body">
                    <p className="faq-answer">{answer}</p>
                </div>
            )}
        </div>
    );
};

export default FaqItem;
