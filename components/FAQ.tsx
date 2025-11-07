import StructuredData from './StructuredData'

interface FAQItem {
  question: string
  answer: string
}

interface FAQProps {
  items?: FAQItem[]
}

const defaultFAQs: FAQItem[] = [
  {
    question: 'What is talc?',
    answer: 'Talc is our planet\'s softest known mineral. It is lamellar, chemically inert and water repellent. Talc has unique properties that bring added performance to a wide range of products and processes.',
  },
  {
    question: 'Is talc safe?',
    answer: 'Yes, our talc products are rigorously tested and are free from asbestos and heavy metals. We ensure the highest standards of quality and purity in all our products.',
  },
  {
    question: 'What is talc used for?',
    answer: 'Talc is used in various industrial applications including cosmetics, paint, ceramic, paper, pharmaceutical, food, and plastic industries.',
  },
  {
    question: 'Does talc cause cancer?',
    answer: 'Our talc products are asbestos-free and meet the highest safety standards. We provide quality talc products that are safe for use in various applications.',
  },
  {
    question: 'What are the features of your talc?',
    answer: 'Our talc products feature high whiteness & brightness, high purity, and are free from asbestos and heavy metals.',
  },
  {
    question: 'Is talc safe for adults?',
    answer: 'Yes, our talc products are safe for use by adults. All our products undergo rigorous quality testing and are free from harmful substances.',
  },
  {
    question: 'What is talcum powder?',
    answer: 'Talcum powder is a powder made from talc, a mineral composed mainly of magnesium, silicon, and oxygen. Our talcum powder is of the highest quality and purity.',
  },
  {
    question: 'How do you ensure quality?',
    answer: 'We have stable and strict quality testing and control teams to ensure our products meet the highest standards. Each product undergoes rigorous testing before distribution.',
  },
]

export default function FAQ({ items = defaultFAQs }: FAQProps) {
  const structuredDataQuestions = items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  }))

  return (
    <>
      <StructuredData type="FAQ" data={{ questions: structuredDataQuestions }} />
      <section className="section-padding bg-white">
        <div className="max-w-[1080px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-900">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-gray-900 mb-2 text-sm md:text-base">
                  {item.question}
                </h3>
                <p className="text-gray-700 text-xs md:text-sm leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

