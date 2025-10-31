import { useGSAP } from "@gsap/react";
import { Typography } from "@shared-ui/Typography";
import { useRef } from "react";

interface IAnimationPeriodProps {
  startYear: number;
  endYear: number;
  tl?: gsap.core.Timeline;
  posititonAnim?: gsap.Position;
}

const AnimationPeriod = ({
  startYear,
  endYear,
  tl,
  posititonAnim,
}: IAnimationPeriodProps) => {
  const startYearRef = useRef<HTMLSpanElement>(null);
  const endYearRef = useRef<HTMLSpanElement>(null);
  const prevStartYear = useRef<number>(startYear);
  const prevEndYear = useRef<number>(endYear);

  useGSAP(() => {
    const oldPeriod = {
      startYear: prevStartYear.current,
      endYear: prevEndYear.current,
    };

    tl?.to(
      oldPeriod,
      {
        startYear: startYear,
        endYear: endYear,
        duration: 0.7,
        ease: "power2.out",
        onUpdate: () => {
          if (startYearRef.current && endYearRef.current) {
            startYearRef.current.textContent = `${Math.round(
              oldPeriod.startYear
            ).toString()}\u00A0\u00A0`;
            endYearRef.current.textContent = Math.round(
              oldPeriod.endYear
            ).toString();
          }
        },
        onComplete: () => {
          prevStartYear.current = oldPeriod.startYear;
          prevEndYear.current = oldPeriod.endYear;
        },
      },
      posititonAnim
    );
  }, [startYear, endYear, posititonAnim]);

  return (
    <>
      <Typography
        ref={startYearRef}
        as="span"
        variant="highlight"
        color="highlight-dark"
      >
        {startYear}
        &nbsp;&nbsp;
      </Typography>
      <Typography
        ref={endYearRef}
        as="span"
        variant="highlight"
        color="highlight-light"
        style={{paddingRight: 'calc(1em / 6)'}}
      >
        {endYear}
      </Typography>
    </>
  );
};

export default AnimationPeriod;
