import { motion } from "framer-motion";
import logo from "../../assets/logo.svg";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={styles.hero}
    >
      <img src={logo} alt="مركز المدينة الطبي" className={styles.logo} />
      <h1>مركز المدينة الطبي</h1>
      <p>رعاية صحية متكاملة في قلب عدن</p>
    </motion.div>
  );
}