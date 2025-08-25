import { motion } from "framer-motion";
import { Code, Monitor, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();
  return (
    <section
      id="about"
      className="border-b border-gray-300 py-20 px-6 flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold mb-8 text-gray-900 dark:text-white"
      >
        {t("about.about")}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="max-w-3xl text-center text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-12"
      >
        {t("about.aboutDesc")}
      </motion.p>

      <div className="grid gap-8 md:grid-cols-3 max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 flex flex-col items-center text-center"
        >
          <Code className="w-10 h-10 text-purple-500 mb-4" />
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            {t("about.cleanCode")}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {t("about.cleanCodeDesc")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 flex flex-col items-center text-center"
        >
          <Monitor className="w-10 h-10 text-blue-500 mb-4" />
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            {t("about.responsiveDesign")}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {t("about.responsiveDesignDesc")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 flex flex-col items-center text-center"
        >
          <Sparkles className="w-10 h-10 text-pink-500 mb-4" />
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            {t("about.UX")}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {t("about.UXDesc")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
