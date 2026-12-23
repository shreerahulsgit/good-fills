'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  Send,
  Check,
  ArrowUpRight,
  Copy,
  ChefHat,
  Truck,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import styles from '@/components/contact-us/contact-view.module.css';

function WhatsAppIcon({ size = 15, className }: { size?: number; className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.301-.15-1.78-.877-2.056-.977-.276-.101-.477-.15-.678.15-.2.3-.778.977-.954 1.178-.175.2-.351.226-.652.075-.301-.15-1.27-.468-2.42-1.493-.895-.798-1.5-1.783-1.676-2.083-.175-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.175.201-.3.301-.501.101-.2.05-.376-.025-.526-.075-.15-.677-1.631-.928-2.233-.244-.587-.492-.507-.677-.517-.175-.01-.376-.01-.577-.01-.201 0-.527.075-.802.376-.276.301-1.054 1.028-1.054 2.508 0 1.48 1.079 2.909 1.23 3.109.15.2 2.124 3.243 5.145 4.545.719.31 1.28.496 1.718.635.722.23 1.378.197 1.9.12.581-.086 1.78-.727 2.03-1.43.25-.702.25-1.303.175-1.43-.075-.126-.276-.226-.577-.376zm-5.467 6.438a9.426 9.426 0 0 1-4.814-1.32l-.345-.205-3.58.939.955-3.489-.225-.358a9.434 9.434 0 0 1-1.447-4.992c0-5.213 4.241-9.454 9.459-9.454 2.527 0 4.902.984 6.69 2.772a9.422 9.422 0 0 1 2.768 6.685c0 5.216-4.242 9.457-9.456 9.457zm7.842-17.298A11.018 11.018 0 0 0 12.005 0C5.939 0 1.002 4.937 1.002 11.003c0 1.939.505 3.832 1.464 5.494L.548 24l7.697-2.019a10.985 10.985 0 0 0 5.76 1.623h.005c6.066 0 11.003-4.937 11.003-11.003 0-2.94-1.144-5.704-3.227-7.787z" />
    </svg>
  );
}

function InstagramIcon({ size = 15, className }: { size?: number; className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon({ size = 15, className }: { size?: number; className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const luxuryEase = [0.16, 1, 0.3, 1] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemFadeVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: luxuryEase },
  },
};

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const KITCHEN_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Why does Good Fills have strict No Return policy?',
    answer:
      'Because every food, infant nutrition, and skincare creation is prepared fresh to order using 100% natural ingredients without artificial preservatives, items cannot be restocked or resold once dispatched. In compliance with FSSAI hygiene standards, all sales are final.',
  },
  {
    id: 'faq-2',
    question: 'What if my parcel arrives damaged or seal tampered?',
    answer:
      'We offer a 100% Transit Safety Guarantee. If your package arrives crushed, punctured, or leaking, take clear photos or video of the box and courier label, and message our WhatsApp concierge with your Order ID within 24 hours. We will promptly dispatch a free replacement or initiate a refund.',
  },
  {
    id: 'faq-3',
    question: 'Can I cancel or modify my order after payment?',
    answer:
      'Because traditional soaking, sprouting, and milling are queued specifically for your batch shortly after checkout, cancellations are only possible if requested before kitchen preparation begins. Once grinding or dispatch is underway, orders cannot be cancelled.',
  },
  {
    id: 'faq-4',
    question: 'How do I track my order & DTDC express courier delivery?',
    answer:
      'You can track your package anytime directly on our live tracking page using your Order ID (e.g. ORD-7776) or registered 10-digit mobile number. You will also receive real-time SMS and WhatsApp notifications with your DTDC AWB number upon dispatch.',
  },
];

const CATEGORIES = [
  'Infant Nutrition & Weaning',
  'Order Tracking',
  'Custom Milling Request',
  'General Inquiry',
];

export function ContactView() {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    orderId: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaq((prev) => (prev === id ? null : id));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const createWhatsAppUrl = (refCode: string) => {
    const lines: string[] = [
      'Hello Good Fills Kitchen! 🌿',
      'I just submitted an inquiry on your website:',
      '',
      `*Inquiry Ref:* ${refCode}`,
      `*Name:* ${formData.name}`,
      `*Phone:* ${formData.phone}`,
      `*Email:* ${formData.email}`,
      `*Category:* ${selectedCategory}`,
    ];

    if (formData.orderId?.trim()) {
      lines.push(`*Order ID:* ${formData.orderId.trim()}`);
    }

    lines.push('', '*Message:*', formData.message.trim(), '', 'Thank you!');

    const fullText = lines.join('\n');
    return `https://wa.me/919742068899?text=${encodeURIComponent(fullText)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/inquiries/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          category: selectedCategory,
          orderId: formData.orderId,
          message: formData.message,
        }),
      });

      const data = await res.json();
      const refCode =
        res.ok && data.success && data.refNumber
          ? data.refNumber
          : `INQ-${Math.floor(100000 + Math.random() * 900000)}`;

      setSubmittedRef(refCode);

      const waUrl = createWhatsAppUrl(refCode);
      setSubmittedWhatsappUrl(waUrl);

      if (typeof window !== 'undefined') {
        const opened = window.open(waUrl, '_blank');
        if (!opened) {
          window.location.href = waUrl;
        }
      }

    } catch (err) {
      console.error('Inquiry submission error:', err);
      const fallbackRef = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedRef(fallbackRef);

      const waUrl = createWhatsAppUrl(fallbackRef);
      setSubmittedWhatsappUrl(waUrl);

      if (typeof window !== 'undefined') {
        const opened = window.open(waUrl, '_blank');
        if (!opened) {
          window.location.href = waUrl;
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyRef = () => {
    if (!submittedRef) return;
    navigator.clipboard.writeText(submittedRef);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  return (
    <div className={styles.contactPageWrapper}>
      <div className={styles.contactContainer}>
        <motion.header
          className={styles.minimalHeader}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <div className={styles.headerLeft}>
            <motion.span variants={itemFadeVariants} className={styles.headerEyebrow}>
              ATELIER CONCIERGE · BENGALURU
            </motion.span>
            <motion.h1 variants={itemFadeVariants} className={styles.pageTitle}>
              Contact the Atelier
            </motion.h1>
            <motion.p variants={itemFadeVariants} className={styles.pageSubtitle}>
              Direct communication for infant weaning questions, custom milling ratios,
              freshness timelines, and DTDC parcel assistance.
            </motion.p>
          </div>

          <motion.div variants={itemFadeVariants} className={styles.headerDirectActions}>
            <motion.a
              href="https://wa.me/919742068899?text=Hello%20Good%20Fills!%20I%20have%20an%20inquiry%20regarding%20your%20homemade%20preparations."
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.headerDirectBtn} ${styles.headerDirectBtnPrimary}`}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            >
              <WhatsAppIcon size={15} />
              <span>WhatsApp Direct</span>
              <motion.span
                whileHover={{ x: 3, y: -3 }}
                transition={{ duration: 0.2 }}
                style={{ display: 'inline-flex' }}
              >
                <ArrowUpRight size={14} />
              </motion.span>
            </motion.a>

            <motion.a
              href="tel:+919742068899"
              className={styles.headerDirectBtn}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              title="Call Good Fills kitchen directly"
            >
              <Phone size={15} />
              <span>Call Kitchen</span>
            </motion.a>

            <motion.a
              href="https://www.instagram.com/goodfills2020"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.headerDirectBtn} ${styles.headerSocialBtn}`}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              title="Follow Good Fills on Instagram (@goodfills2020)"
              aria-label="Instagram @goodfills2020"
            >
              <InstagramIcon size={15} />
              <span className={styles.headerSocialLabel}>Instagram Page</span>
            </motion.a>

            <motion.a
              href="https://www.facebook.com/share/1FMwVm7H2b"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.headerDirectBtn} ${styles.headerSocialBtn}`}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              title="Follow Good Fills on Facebook"
              aria-label="Facebook Good Fills"
            >
              <FacebookIcon size={15} />
              <span className={styles.headerSocialLabel}>Facebook Page</span>
            </motion.a>
          </motion.div>
        </motion.header>

        <div className={styles.splitGrid}>
          <motion.div
            className={styles.formPane}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: luxuryEase, delay: 0.15 }}
          >
            <h2 className={styles.formPaneTitle}>Send an Atelier Note</h2>
            <p className={styles.formPaneDesc}>
              We read every message directly in our Bengaluru kitchen and respond within 2–4 daylight hours.
            </p>

            <AnimatePresence mode="wait">
              {submittedRef ? (
                <motion.div
                  key="success-state"
                  className={styles.successMessage}
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.45, ease: luxuryEase }}
                >
                  <motion.div
                    className={styles.successIcon}
                    initial={{ rotate: -20, scale: 0.8 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 18 }}
                  >
                    <Check size={26} strokeWidth={2.6} />
                  </motion.div>
                  <h3 className={styles.successTitle}>Note Received</h3>
                  <p className={styles.successText}>
                    Thank you, {formData.name || 'friend'}. We have queued your note directly in our kitchen log and opened WhatsApp so you can continue the conversation with us directly.
                  </p>
                  
                  <div className={styles.successRefBadge}>
                    <span>Ref Code: <strong>{submittedRef}</strong></span>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      className={styles.copyBtn}
                      title="Copy Reference Code"
                    >
                      <Copy size={12} />
                      {copiedRef ? 'Copied!' : 'Copy'}
                    </button>
                  </div>

                  {submittedWhatsappUrl && (
                    <motion.a
                      href={submittedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.successWhatsappBtn}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <WhatsAppIcon size={16} />
                      <span>Continue in WhatsApp</span>
                    </motion.a>
                  )}

                  <motion.button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setSubmittedWhatsappUrl(null);
                      setFormData({ name: '', phone: '', email: '', orderId: '', message: '' });
                    }}
                    className={styles.sendAnotherBtn}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Send Another Note
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className={styles.categoryLabel}>Select Inquiry Subject:</span>
                  <div className={styles.categoryGroup}>
                    {CATEGORIES.map((cat) => {
                      const isActive = selectedCategory === cat;
                      return (
                        <motion.button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className={`${styles.categoryBtn} ${
                            isActive ? styles.categoryBtnActive : ''
                          }`}
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                        >
                          {cat}
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className={styles.inputRow}>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="name-input" className={styles.fieldLabel}>
                        Full Name *
                      </label>
                      <input
                        id="name-input"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Priya Sharma"
                        className={styles.inputControl}
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label htmlFor="phone-input" className={styles.fieldLabel}>
                        Mobile / WhatsApp *
                      </label>
                      <input
                        id="phone-input"
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className={styles.inputControl}
                      />
                    </div>
                  </div>

                  <div className={styles.inputRow}>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="email-input" className={styles.fieldLabel}>
                        Email Address *
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="priya@example.com"
                        className={styles.inputControl}
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label htmlFor="order-input" className={styles.fieldLabel}>
                        Order ID <span className={styles.fieldLabelOptional}>(Optional)</span>
                      </label>
                      <input
                        id="order-input"
                        type="text"
                        name="orderId"
                        value={formData.orderId}
                        onChange={handleInputChange}
                        placeholder="e.g. ORD-1001"
                        className={styles.inputControl}
                      />
                    </div>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="message-input" className={styles.fieldLabel}>
                      Message or Dietary Question *
                    </label>
                    <textarea
                      id="message-input"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your requirements, baby's age, custom flour texture, or delivery tracking question..."
                      className={styles.textareaControl}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className={styles.submitBtn}
                    whileHover={!isSubmitting ? { scale: 1.01, y: -2 } : {}}
                    whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    {isSubmitting ? (
                      <>
                        <div className={styles.submitSpinner} />
                        <span>Transmitting Note to Hearth...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Kitchen Inquiry</span>
                        <motion.span
                          animate={{ x: [0, 3, 0] }}
                          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                          style={{ display: 'inline-flex' }}
                        >
                          <Send size={15} />
                        </motion.span>
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            className={styles.infoPane}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: luxuryEase, delay: 0.28 }}
          >
            <motion.div
              className={styles.coordinatesCard}
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
            >
              <div className={styles.coordinatesHeader}>
                <h3 className={styles.coordinatesTitle}>Kitchen Direct Coordinates</h3>
                <div className={styles.liveStatusBadge}>
                  <div className={styles.livePulseDot}>
                    <div className={styles.livePing} />
                    <div className={styles.liveDot} />
                  </div>
                  <span>Hearth Active</span>
                </div>
              </div>

              <ul className={styles.contactDetailList}>
                <motion.li
                  className={styles.contactDetailItem}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <div className={styles.detailIconBox}>
                    <MapPin size={17} />
                  </div>
                  <div className={styles.detailContent}>
                    <span className={styles.detailLabel}>Atelier Hearth</span>
                    <span className={styles.detailValue}>#61, KR Road, 7th Block, Jayanagar, Bengaluru, Karnataka 560070, India</span>
                  </div>
                </motion.li>

                <motion.li
                  className={styles.contactDetailItem}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <div className={styles.detailIconBox}>
                    <Phone size={17} />
                  </div>
                  <div className={styles.detailContent}>
                    <span className={styles.detailLabel}>Direct Line &amp; WhatsApp</span>
                    <a
                      href="https://wa.me/919742068899"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.detailValue} ${styles.detailValueLink}`}
                    >
                      <span>+91 97420 68899</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </motion.li>

                <motion.li
                  className={styles.contactDetailItem}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <div className={styles.detailIconBox}>
                    <Mail size={17} />
                  </div>
                  <div className={styles.detailContent}>
                    <span className={styles.detailLabel}>Email Dispatch</span>
                    <a
                      href="mailto:goodfillsproducts@gmail.com"
                      className={`${styles.detailValue} ${styles.detailValueLink}`}
                    >
                      <span>goodfillsproducts@gmail.com</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </motion.li>

                <motion.li
                  className={styles.contactDetailItem}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <div className={styles.detailIconBox}>
                    <Clock size={17} />
                  </div>
                  <div className={styles.detailContent}>
                    <span className={styles.detailLabel}>Kitchen &amp; Support Hours</span>
                    <span className={styles.detailValue}>Monday – Saturday: 9:00 AM – 7:00 PM IST</span>
                  </div>
                </motion.li>
              </ul>
            </motion.div>

            <motion.div
              className={styles.faqsContainer}
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
            >
              <h3 className={styles.faqsHeading}>Direct Kitchen Answers</h3>
              <div className={styles.faqsList}>
                {KITCHEN_FAQS.map((faq) => {
                  const isOpen = openFaq === faq.id;
                  return (
                    <div key={faq.id} className={styles.faqItem}>
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        className={styles.faqTrigger}
                        aria-expanded={isOpen}
                      >
                        <span>{faq.question}</span>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25, ease: luxuryEase }}
                          style={{ display: 'inline-flex' }}
                        >
                          <ChevronDown size={16} className={styles.faqIcon} />
                        </motion.div>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: luxuryEase }}
                            style={{ overflow: 'hidden' }}
                          >
                            <p className={styles.faqBody}>{faq.answer}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className={styles.trustStrip}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: luxuryEase }}
        >
          <motion.div
            className={styles.trustPillar}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
          >
            <div className={styles.trustIconBox}>
              <ChefHat size={20} />
            </div>
            <div>
              <h4 className={styles.trustTitle}>Milled Fresh to Order</h4>
              <p className={styles.trustText}>
                Never warehoused or stale. We soak, sprout, and mill fresh after checkout in Bengaluru.
              </p>
            </div>
          </motion.div>

          <motion.div
            className={styles.trustPillar}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
          >
            <div className={styles.trustIconBox}>
              <Truck size={20} />
            </div>
            <div>
              <h4 className={styles.trustTitle}>DTDC Express Courier</h4>
              <p className={styles.trustText}>
                Consignments dispatched via air express with real-time SMS and WhatsApp milestone telemetry.
              </p>
            </div>
          </motion.div>

          <motion.div
            className={styles.trustPillar}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
          >
            <div className={styles.trustIconBox}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4 className={styles.trustTitle}>Direct Human Care</h4>
              <p className={styles.trustText}>
                Communicate directly with the artisans who prepare your infant, bath, and nutrition blends.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}