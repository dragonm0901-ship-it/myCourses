import { useState } from 'react';
import TopBar from '../components/TopBar';
import { motion } from 'framer-motion';
import { LifeBuoy, Mail, PhoneCall, HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';

const FAQS = [
  { q: "How do I access my course materials?", a: "All course materials including videos, text resources, and Jupyter notebooks are accessible from the Course Detail view under the 'Materials' tab after enrollment." },
  { q: "What happens if my subscription expires?", a: "You will retain access to your earned certificates, but you will lose access to the course content until renewed." },
  { q: "Can I get a refund?", a: "Yes! We offer a 30-day money back guarantee on all courses. Contact our support team to initiate a refund." },
  { q: "How do course certificates work?", a: "Upon completing all lessons and assignments in a course, a certificate is automatically generated and downloadable from your profile." },
  { q: "Are courses available in Nepali?", a: "Currently all courses are in English, but we are actively working on Nepali subtitles for our most popular courses." },
];

const Support = () => {
  /** @type {[number | null, React.Dispatch<React.SetStateAction<number | null>>]} */
  const [openFaq, setOpenFaq] = useState(/** @type {number | null} */ (null));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full flex flex-col h-full p-6 lg:p-10"
    >
      <TopBar />

      <div className="max-w-4xl mx-auto w-full">
        <div className="text-center mb-12 mt-4">
          <div className="w-16 h-16 bg-brand-orange/10 text-brand-orange rounded-2xl flex items-center justify-center mx-auto mb-6">
            <LifeBuoy size={32} />
          </div>
          <h2 className="text-4xl font-bold text-brand-black dark:text-white mb-4">How can we help?</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto">Search our knowledge base or get in touch with our team for dedicated technical support.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-[32px] shadow-sm border border-gray-100 dark:border-gray-700 text-center hover:shadow-md transition-shadow cursor-pointer">
            <Mail className="mx-auto text-brand-blue mb-4" size={28} />
            <h3 className="text-lg font-bold text-brand-black dark:text-white mb-2">Email Support</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">We respond within 24 hours.</p>
            <button className="text-brand-blue font-bold text-sm hover:underline">support@mycourses.app</button>
          </div>
          <div className="bg-white dark:bg-gray-800 p-8 rounded-[32px] shadow-sm border border-gray-100 dark:border-gray-700 text-center hover:shadow-md transition-shadow cursor-pointer">
            <PhoneCall className="mx-auto text-brand-orange mb-4" size={28} />
            <h3 className="text-lg font-bold text-brand-black dark:text-white mb-2">Phone Support</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">For urgent billing or access issues.</p>
            <button className="text-brand-black dark:text-white font-bold text-sm bg-brand-lime px-6 py-2 rounded-full hover:scale-105 transition-transform">+977 01-5555555</button>
          </div>
          <div className="bg-white dark:bg-gray-800 p-8 rounded-[32px] shadow-sm border border-gray-100 dark:border-gray-700 text-center hover:shadow-md transition-shadow cursor-pointer">
            <MessageCircle className="mx-auto text-emerald-500 mb-4" size={28} />
            <h3 className="text-lg font-bold text-brand-black dark:text-white mb-2">Live Chat</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Available Mon–Fri, 10am–6pm NPT.</p>
            <button className="text-white font-bold text-sm bg-emerald-500 px-6 py-2 rounded-full hover:scale-105 transition-transform">Start Chat</button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-[32px] p-8 shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-xl font-bold text-brand-black dark:text-white mb-6 flex items-center gap-3">
             <HelpCircle size={24} className="text-gray-400" /> Frequently Asked Questions
          </h3>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="border border-gray-100 dark:border-gray-700 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center p-5 text-left"
                >
                  <h4 className="font-bold text-brand-black dark:text-white pr-4">{faq.q}</h4>
                  {openFaq === idx ? <ChevronUp size={18} className="text-gray-400 shrink-0" /> : <ChevronDown size={18} className="text-gray-400 shrink-0" />}
                </button>
                {openFaq === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-5 pb-5"
                  >
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Support;
