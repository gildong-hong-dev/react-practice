import Faq from './Faq';

function FaqList() {
    const faqs = [
        {
            id: 1,
            question: '배송은 얼마나 걸리나요?',
            answer: '평균 2~3일 소요됩니다.'
        },
        {
            id: 2,
            question: '교환 및 환불은 가능한가요?',
            answer: '상품 수령 후 7일 이내 가능합니다.'
        },
        {
            id: 3,
            question: '배송비는 얼마인가요?',
            answer: '배송비는 3,000원입니다.'
        },
        {
            id: 4,
            question: '그래서 고객문의는 어디에서 해야함?',
            answer: '아래 전화번호 있음 ㄱㄱ'

        }
    ];

    return (
        <div>
            {
                faqs.map(function (faq) {
                    return (
                        <Faq
                            key={faq.id}
                            question={faq.question}
                            answer={faq.answer}
                        />
                    );
                })
            }
        </div>
    );
}

export default FaqList;