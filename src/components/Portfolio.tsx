import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Portfolio() {
  const { t } = useTranslation();
  const projects = [
    {
      title: `${t("portfolio.project")} `,
      desc: "تطبيق ويب حديث بواجهة متجاوبة وسريعة.",
      img: "/projects/project1.jpeg",
    },
    {
      title: `${t("portfolio.project")} 2`,
      desc: "لوحة تحكم تفاعلية بإحصائيات ورسوم بيانية.",
      img: "/projects/project2.png",
    },
    {
      title: `${t("portfolio.project")} 3`,
      desc: "موقع بورتفوليو شخصي أنيق مع أنيميشن.",
      img: "/projects/project3.jpeg",
    },
    {
      title: `${t("portfolio.project")} 4`,
      desc: "متجر إلكتروني كامل مع عربة تسوق ودفع.",
      img: "/projects/project4.jpg",
    },
    {
      title: `${t("portfolio.project")} 5`,
      desc: "مدونة متكاملة مع نظام مقالات وتصنيفات.",
      img: "/projects/project1.jpeg",
    },
    {
      title: `${t("portfolio.project")} 6`,
      desc: "تطبيق مهام يومية مع حفظ البيانات.",
      img: "/projects/project6.png",
    },
  ];
  return (
    <section
      id="portfolio"
      className="border-b border-gray-300 py-20 px-6 bg-gray-50 dark:bg-gray-900"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold text-center mb-12 text-gray-900 dark:text-white"
      >
        {t("portfolio.MyWorks")}
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className="rounded-2xl bg-white dark:bg-gray-800 shadow-md hover:shadow-lg overflow-hidden transition flex flex-col"
          >
            {/* صورة ال{t("portfolio.project"} */}
            <div className="h-full w-full overflow-hidden">
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-full object-cover hover:scale-105 transition"
              />
            </div>

            {/* محتوى ال{t("portfolio.project"} */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                {p.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 flex-grow">
                {p.desc}
              </p>

              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 inline-block px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium shadow hover:shadow-pink-400/40 transition"
              >
                {t("portfolio.projectView")}
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
