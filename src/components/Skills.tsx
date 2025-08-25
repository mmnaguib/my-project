import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaReact, FaJs, FaCss3Alt, FaHtml5, FaGitAlt } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiFramer } from "react-icons/si";

const skills = [
  { icon: <FaReact size={40} className="text-sky-500" />, name: "React" },
  {
    icon: <SiNextdotjs size={40} className="text-gray-900 dark:text-white" />,
    name: "Next.js",
  },
  { icon: <FaJs size={40} className="text-yellow-400" />, name: "JavaScript" },
  {
    icon: <SiTailwindcss size={40} className="text-cyan-500" />,
    name: "TailwindCSS",
  },
  { icon: <FaCss3Alt size={40} className="text-blue-500" />, name: "CSS3" },
  { icon: <FaHtml5 size={40} className="text-orange-500" />, name: "HTML5" },
  {
    icon: <SiFramer size={40} className="text-pink-500" />,
    name: "Framer Motion",
  },
  { icon: <FaGitAlt size={40} className="text-red-500" />, name: "Git" },
];

export default function Skills() {
  const { t } = useTranslation();
  return (
    <section
      id="skills"
      className="border-b border-gray-300 py-20 flex flex-col items-center justify-center px-6 bg-gray-50 dark:bg-gray-900"
    >
      {/* العنوان */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-extrabold mb-12 text-gray-900 dark:text-white"
      >
        {t("skills.MySkills")}
      </motion.h2>

      {/* شبكة المهارات */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-5xl">
        {skills.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="flex flex-col items-center gap-3 bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition"
          >
            {s.icon}
            <span className="text-lg font-medium text-gray-800 dark:text-gray-200">
              {s.name}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
