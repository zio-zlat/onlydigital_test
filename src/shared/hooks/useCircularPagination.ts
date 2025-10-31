import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { TPropertiesCircularPagination } from "../types";
import { useRef } from "react";

interface ICircularPagination {
  parentRef: React.RefObject<HTMLElement | null>;
  dotsRefs: React.RefObject<HTMLElement[]>;
  tweenProperties: TPropertiesCircularPagination;
  currentIndex: number;
  totalDots: number;
  step: number;
  radius: number;
  direction: "cw" | "ccw";
  angleOffset?: number;
  tl?: gsap.core.Timeline;
  posititonAnim?: gsap.Position;
}

export const useCircularPagination = ({
  parentRef,
  dotsRefs,
  tweenProperties,
  currentIndex,
  totalDots,
  step,
  radius,
  direction,
  angleOffset = 0,
  tl,
  posititonAnim,
}: ICircularPagination) => {
  const contentTweens = useRef<gsap.core.Tween[]>([]);
  const labelTweens = useRef<gsap.core.Tween[]>([]);
  const prevIndex = useRef<number>(currentIndex);

  //Первоначальный поворот круга и размещение точек на нем
  useGSAP(
    () => {
      const initialRotation =
        direction === "cw"
          ? currentIndex * step - angleOffset
          : -currentIndex * step - angleOffset;

      gsap.set(parentRef.current, {
        rotation: initialRotation,
        width: radius * 2,
        height: radius * 2,
      });

      dotsRefs.current.forEach((dot, index) => {
        const angleRad = (step * index * Math.PI) / 180;
        const x = Math.cos(angleRad) * radius;
        const y = Math.sin(angleRad) * radius;

        gsap.set(dot, {
          x,
          y,
          rotate: -initialRotation,
        });
      });
    },
    { dependencies: [radius, direction, angleOffset, step], scope: parentRef }
  );

  //Создание анимаций контента точки
  useGSAP(
    () => {
      dotsRefs.current.forEach((dot, index) => {
        const contents = dot.querySelectorAll("[data-animate='content']");
        const labels = dot.querySelectorAll("[data-animate='label']");

        contentTweens.current[index] = gsap.to(
          contents,
          tweenProperties.content
        );

        labelTweens.current[index] = gsap.to(labels, tweenProperties.label);

        if (index === currentIndex) {
          contentTweens.current[index].progress(1);
          labelTweens.current[index].progress(1);
        }
      });
    },
    { dependencies: [tweenProperties], scope: parentRef }
  );

  //Анимация поворота круга при изменении индекса
  useGSAP(
    () => {
      if (currentIndex === prevIndex.current) return;

      const diff = currentIndex - prevIndex.current;
      let shortStep =
        Math.abs(diff) === totalDots / 2 || diff < 0
          ? ((diff - totalDots / 2) % totalDots) + totalDots / 2 //поворот круга против часовой
          : ((diff + totalDots / 2) % totalDots) - totalDots / 2; //поворот круга по часовой

      const rotationAngle = -shortStep * step;

      const anim = gsap
        .timeline({ defaults: { duration: 0.7, ease: "none" } })
        .to(parentRef.current, {
          rotate: `+=${rotationAngle}`,
          onStart: () => {
            contentTweens.current[prevIndex.current].reverse();
            labelTweens.current[prevIndex.current].reverse();
            contentTweens.current[currentIndex].play();
          },
          onComplete: () => {
            labelTweens.current[currentIndex].play();
            prevIndex.current = currentIndex;
          },
        })
        .to(dotsRefs.current, { rotate: `-=${rotationAngle}` }, "<");

      tl?.add(anim, posititonAnim);
    },
    { dependencies: [currentIndex, posititonAnim], scope: parentRef }
  );

  const onMouseEnterDot = (index: number) => {
    contentTweens.current[index].play();
  };

  const onMouseLeaveDot = (index: number) => {
    if (index === currentIndex) return;
    contentTweens.current[index].reverse();
  };

  return { onMouseEnterDot, onMouseLeaveDot };
};
