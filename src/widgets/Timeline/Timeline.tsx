import { TTimelineData } from "src/shared/types";
import { useContext, useEffect, useState } from "react";
import WidthContext from "@context/WidthContext";
import styles from "./timeline.module.scss";
import {
  CircularPagination,
  AnimationPeriod,
  NavBar,
  TimelineSlide,
  HorizontalPagination,
} from "./ui";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const handleRadius = (width: number) => {
  if (width > 1024) {
    return 265;
  } else return 200;
};

interface ITimelineSliderProps {
  timeline: TTimelineData[];
}

const TimelineSlider = ({ timeline }: ITimelineSliderProps) => {
  const { width } = useContext(WidthContext);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const currentSlide = timeline[currentIndex];
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [tl, setTl] = useState<gsap.core.Timeline>();

  useGSAP(() => {
    const timeline = gsap.timeline({
      paused: true,
      onStart: () => setIsAnimating(true),
      onComplete: () => {
        setIsAnimating(false);
        timeline.clear();
      },
    });

    setTl(timeline);
  }, []);

  useEffect(() => {
    if (!tl) return;
    tl.restart();
  }, [currentIndex]);

  const changeIndex = (index: number) => {
    if (index === currentIndex || isAnimating) return;
    setCurrentIndex(index);
  };

  return (
    <div className={styles["timeline-wrapper"]}>
      <div className={styles.timeline_track}>
        <div className={styles.timeline_period}>
          <AnimationPeriod
            startYear={currentSlide.startYear}
            endYear={currentSlide.endYear}
            tl={tl}
            posititonAnim={"start"}
          />
        </div>
        {width > 768 && (
          <CircularPagination
            data={timeline}
            currentIndex={currentIndex}
            radius={handleRadius(width)}
            onClick={changeIndex}
            tl={tl}
            posititonAnim={"start"}
          />
        )}
      </div>
      <div className={styles.event}>
        <div className={styles.timeline_navBar}>
          <NavBar
            currentIndex={currentIndex}
            totalIndexes={timeline.length}
            onClick={changeIndex}
          />
          {width < 768 && (
            <HorizontalPagination
              data={timeline}
              currentIndex={currentIndex}
              onClick={changeIndex}
              className={styles.timeline_navBar_pagination}
            />
          )}
        </div>
        <TimelineSlide
          slide={currentSlide}
          tl={tl}
          hidePosititon={"start"}
          appearancePosititon={">+0.4"}
        />
      </div>
    </div>
  );
};

export default TimelineSlider;
