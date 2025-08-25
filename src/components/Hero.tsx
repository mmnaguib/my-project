import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  const bubbles = Array.from({ length: 8 });

  return (
    <section
      id="home"
      className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden 
      bg-gradient-to-b from-indigo-200 via-purple-200 to-pink-100 
      dark:from-gray-900 dark:via-black dark:to-gray-900 px-4"
    >
      {/* فقاعات متحركة */}
      {bubbles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-black/10 dark:bg-white/10"
          style={{
            width: `${40 + Math.random() * 100}px`,
            height: `${40 + Math.random() * 100}px`,
            left: `${Math.random() * 100}%`,
            bottom: "-150px",
          }}
          animate={{ y: ["0%", "-120vh"] }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* المحتوى */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative text-6xl md:text-7xl font-extrabold mb-8 text-gray-900 dark:text-white"
      >
        {t("hero.title", "مرحبًا 👋 أنا مطور واجهات")}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="relative text-2xl md:text-3xl text-gray-700 dark:text-gray-300 max-w-4xl mb-6"
      >
        {t("hero.subtitle")}
      </motion.p>

      {/* جملة إضافية */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="relative text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mb-8"
      >
        {t("hero.extra")}
      </motion.p>

      {/* زر تحميل CV */}
      <motion.a
        href="/MohamedNaguib-frontend.pdf"
        download
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative px-8 py-4 rounded-2xl 
        bg-gradient-to-r from-purple-500 to-pink-500 
        dark:from-blue-600 dark:to-purple-600
        text-white font-semibold text-lg shadow-lg 
        hover:shadow-pink-500/40 dark:hover:shadow-blue-500/40 transition"
      >
        {t("hero.downloadCV")}
      </motion.a>
    </section>
  );
}
