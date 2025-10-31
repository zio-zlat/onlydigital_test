import { TPropertiesCircularPagination, TTimelineData } from "src/shared/types";
import styles from "./circularPagination.module.scss";
import { useRef } from "react";
import { Typography } from "@shared-ui/Typography";
import { useCircularPagination } from "../../../../shared/hooks/useCircularPagination";
import { RoundButton } from "@shared-ui/Button";

//Свойства для анимации контента и лейбла точек пагинации
const TWEEN_PROPERTIES: TPropertiesCircularPagination = {
  content: {
    width: "100%",
    height: "100%",
    borderColor: "#303e5880",
    backgroundColor: "#fff",
    duration: 0.3,
    ease: "power1.out",
    paused: true,
  },
  label: { opacity: 1, duration: 0.3, ease: "power1.out", paused: true },
} as const;

interface ICircularPaginationProps {
  data: TTimelineData[];
  currentIndex: number;
  radius: number;
  onClick: (index: number) => void;
  tl?: gsap.core.Timeline;
  posititonAnim?: gsap.Position;
}

const CircularPagination = ({
  data,
  currentIndex,
  radius,
  onClick,
  tl,
  posititonAnim
}: ICircularPaginationProps) => {
  const totalDots = data.length;
  const step = 360 / totalDots;

  const circleRef = useRef<HTMLDivElement | null>(null);
  const dotsRefs = useRef<HTMLDivElement[]>([]);

  const { onMouseEnterDot, onMouseLeaveDot } = useCircularPagination({
    parentRef: circleRef,
    dotsRefs: dotsRefs,
    tweenProperties: TWEEN_PROPERTIES,
    currentIndex: currentIndex,
    totalDots: totalDots,
    step: step,
    radius: radius,
    direction: "ccw",
    angleOffset: 60,
    tl: tl,
    posititonAnim: posititonAnim
  });

  return (
    <div ref={circleRef} className={styles.pagination}>
      {data.map((item, index) => (
        <div
          key={item.id}
          ref={(el) => {
            if (el) dotsRefs.current[index] = el;
          }}
          className={styles.pagination_dot}
        >
          <RoundButton
            size="lg"
            onClick={() => onClick(index)}
            onMouseEnter={() => onMouseEnterDot(index)}
            onMouseLeave={() => onMouseLeaveDot(index)}
          >
            <div data-animate="content" className={styles.button_content}>
              <Typography as="span">{item.id}</Typography>
            </div>
          </RoundButton>
          <Typography
            data-animate="label"
            as="span"
            style={{ fontWeight: 700 }}
            className={styles.category_label}
          >
            {item.category}
          </Typography>
        </div>
      ))}
    </div>
  );
};

export default CircularPagination;
