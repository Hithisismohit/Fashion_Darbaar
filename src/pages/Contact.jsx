import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ContactForm from "../components/ContactForm";
import { STORE_NAME, STORE_CITY, EMAIL_ADDRESS, getWhatsAppLink } from "../config/store";

export default function Contact() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="Reach Us" title="Get in Touch" subtitle="" />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-14 mt-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="rounded-2xl border border-line bg-cream p-7">
              <h3 className="font-display text-xl text-ink mb-1">{STORE_NAME}</h3>
              <p className="flex items-center gap-2 text-stone text-sm mt-3">
                <MapPin className="w-4 h-4 text-gold-dim shrink-0" /> {STORE_CITY}
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-cream p-7 flex flex-col gap-3">
              <h4 className="text-[11px] tracking-wide-label uppercase text-stone">WhatsApp</h4>
              <p className="text-ink text-sm">Chat with us on WhatsApp</p>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 bg-[#25D366] text-white text-sm px-6 py-3 rounded-full hover:brightness-95 transition-all self-start"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
            </div>

            <div className="rounded-2xl border border-line bg-cream p-7 flex flex-col gap-3">
              <h4 className="text-[11px] tracking-wide-label uppercase text-stone">Email</h4>
              <p className="text-ink text-sm break-all">{EMAIL_ADDRESS}</p>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="mt-2 flex items-center justify-center gap-2 border border-ink/15 text-ink text-sm px-6 py-3 rounded-full hover:border-gold-dim hover:text-gold-dim transition-colors self-start"
              >
                <Mail className="w-4 h-4" /> Send Email
              </a>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-line bg-cream p-7 sm:p-10"
          >
            <h3 className="font-display text-2xl text-ink mb-1">Send an Enquiry</h3>
            <p className="text-stone text-sm mb-8">
              Tell us what you&rsquo;re looking for and we&rsquo;ll get back to you shortly.
            </p>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
