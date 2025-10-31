import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";
import { useContext, useEffect, useRef, useState } from "react";
import { Typography } from "@shared-ui/Typography";
import { TEvent } from "src/shared/types";
import { RoundButton } from "@shared-ui/Button";
import WidthContext from "@context/WidthContext";
import Arrow from "@images/arrow.svg";
import styles from "./eventsSlider.module.scss";

import "swiper/css";

interface IEventSlider {
  events: TEvent[];
  ref?: React.RefObject<HTMLDivElement | null>;
}

const EventsSlider = ({ events, ref }: IEventSlider) => {
  const { width } = useContext(WidthContext);
  const swiperRef = useRef<SwiperRef | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideTo(0, 0);
    }
  }, [events]);

  return (
    <div ref={ref} className={styles["slider-wrapper"]}>
      {width > 768 && (
        <>
          <RoundButton
            size="sm"
            disabled={isBeginning}
            onClick={() => swiperRef.current?.swiper.slidePrev()}
            data-dir="prev"
            className={styles["nav-button"]}
          >
            <Arrow className={styles["nav-button_content"]} />
          </RoundButton>
          <RoundButton
            size="sm"
            disabled={isEnd}
            onClick={() => swiperRef.current?.swiper.slideNext()}
            data-dir="next"
            className={styles["nav-button"]}
          >
            <Arrow className={styles["nav-button_content"]} />
          </RoundButton>
        </>
      )}
      <Swiper
        spaceBetween={width > 480 ? 80 : 25}
        slidesPerView="auto"
        grabCursor
        ref={swiperRef}
        onSlideChange={(swiper) => {
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
      >
        {events.map((event, index) => (
          <SwiperSlide key={`${event.year}-${index}`} className={styles.slide}>
            <div className={styles.slide_content}>
              <Typography
                as="span"
                variant="text_lg"
                font="font-secondary"
                color="color-secondary"
              >
                {event.year}
              </Typography>
              <Typography>{event.description}</Typography>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default EventsSlider;
