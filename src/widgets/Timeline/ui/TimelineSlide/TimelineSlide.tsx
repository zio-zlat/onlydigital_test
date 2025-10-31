import { useGSAP } from "@gsap/react";
import { Typography } from "@shared-ui/Typography";
import { TTimelineData } from "@types";
import { EventsSlider } from "@widgets/EventsSlider";
import { useContext, useRef, useState } from "react";
import WidthContext from "@context/WidthContext";
import styles from "./timelineSlide.module.scss";

interface ITimelineSlideProps {
  slide: TTimelineData;
  tl?: gsap.core.Timeline;
  hidePosititon?: gsap.Position;
  appearancePosititon?: gsap.Position;
}

const TimelineSlide = ({
  slide,
  tl,
  hidePosititon,
  appearancePosititon,
}: ITimelineSlideProps) => {
  const { width } = useContext(WidthContext);
  const slideRef = useRef<HTMLDivElement | null>(null);
  const [newSlide, setNewSlide] = useState<TTimelineData>(slide);

  useGSAP(() => {
    tl?.fromTo(
      slideRef.current,
      { opacity: 1 },
      {
        opacity: 0,
        duration: 0.3,
        ease: "power1.out",
        onComplete: () => {
          setNewSlide(slide);
        },
      },
      hidePosititon
    );

    tl?.set(slideRef.current, { y: +3 }, ">");

    tl?.to(
      slideRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: "power1.out",
      },
      appearancePosititon
    );
  }, [slide]);

  return (
    <div ref={slideRef} className={styles["slide-wrapper"]}>
      {width < 768 && (
        <>
          <Typography style={{ fontWeight: 700 }}>
            {newSlide.category}
          </Typography>
          <div className={styles.divider} />
        </>
      )}
      <EventsSlider events={newSlide.events} />
    </div>
  );
};

export default TimelineSlide;
