import Minibio from "@/components/minibio";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.containerMain}>
      <Minibio />
    </div>
  );
}