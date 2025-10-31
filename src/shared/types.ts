export type TEvent = {
  year: number;
  description: string;
};

export type TTimelineData = {
  id: number;
  category: string;
  startYear: number;
  endYear: number;
  events: TEvent[];
};

export type TPropertiesCircularPagination = {
  content: gsap.TweenVars;
  label: gsap.TweenVars;
};
