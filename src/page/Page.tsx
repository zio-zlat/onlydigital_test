import { Timeline } from "@widgets/Timeline";
import { TIMELINE_DATA } from "../shared/constants";
import styles from "./page.module.scss";
import { Typography } from "@shared-ui/Typography";
import { useEffect, useState } from "react";
import WidthContext from "@context/WidthContext";

const Page = () => {
  const [width, setWidth] = useState<number>(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <WidthContext.Provider value={{ width }}>
      <main className={styles.main}>
        <section className={styles.section}>
          <div className={styles.section_content}>
            <Typography
              as="h1"
              variant="heading"
              className={styles.section_header}
            >
              Исторические даты
            </Typography>
            <Timeline timeline={TIMELINE_DATA} />
          </div>
        </section>
      </main>
    </WidthContext.Provider>
  );
};

export default Page;
