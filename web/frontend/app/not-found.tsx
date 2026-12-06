import Link from "next/link";
import styles from "../components/ReadingLayout.module.css";

export default function NotFound() {
  return (
    <section className={styles.recovery}>
      <h1>Không có trang này đâu.</h1>
      <p>
        Chắc đường dẫn vừa đổi hoặc bạn gõ nhầm. Quay về trang chủ hoặc qua
        thẳng trình soát cho nhanh.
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
