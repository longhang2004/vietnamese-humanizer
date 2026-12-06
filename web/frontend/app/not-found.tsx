import Link from "next/link";
import styles from "../components/ReadingLayout.module.css";

export default function NotFound() {
  return (
    <section className={styles.recovery}>
      <h1>Trang này đi đâu mất rồi.</h1>
      <p>
        Chắc đường dẫn vừa đổi hoặc bạn gõ lẹ tay quá. Quay về trang chủ hoặc
        ghé thẳng trình soát cho đỡ mất công.
      </p>
      <div className={styles.actions}>
        <Link className="button-primary" href="/">
          Về trang chủ
        </Link>
        <Link className="button-secondary" href="/check">
          Soát văn bản
        </Link>
      </div>
    </section>
  );
}
