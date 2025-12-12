import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className="h-max">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit
            adipisci, recusandae ducimus rerum labore minus delectus odit
            sapiente porro voluptates doloribus nostrum rem ex, incidunt
            accusamus similique. Laborum, illo corrupti!
          </p>
        </div>
      </main>
    </div>
  );
}
