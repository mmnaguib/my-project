import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();
  return (
    <section
      id="contact"
      className="py-20 flex flex-col items-center justify-center px-6 bg-gray-50 dark:bg-gray-900"
    >
      {/* العنوان */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold mb-10 text-gray-900 dark:text-white"
      >
        {t("contact.contactMe")}
      </motion.h2>

      {/* الفورم */}
      <motion.form
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg flex flex-col gap-5 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md"
      >
        <input
          type="text"
          placeholder="الاسم"
          className="p-4 rounded-xl border border-gray-300 dark:border-gray-700 dark:bg-gray-900 focus:ring-2 focus:ring-purple-500 outline-none transition"
        />
        <input
          type="email"
          placeholder="الإيميل"
          className="p-4 rounded-xl border border-gray-300 dark:border-gray-700 dark:bg-gray-900 focus:ring-2 focus:ring-purple-500 outline-none transition"
        />
        <textarea
          placeholder="رسالتك"
          rows={4}
          className="p-4 rounded-xl border border-gray-300 dark:border-gray-700 dark:bg-gray-900 focus:ring-2 focus:ring-purple-500 outline-none transition"
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-pink-400/40 transition"
        >
          {t("contact.send")}
        </motion.button>
      </motion.form>
    </section>
  );
}
