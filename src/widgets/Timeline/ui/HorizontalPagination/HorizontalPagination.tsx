import { RoundButton } from "@shared-ui/Button";
import { TTimelineData } from "@types";
import styles from "./horizontalPagination.module.scss";
import clsx from "clsx";

interface IHorizontalPaginationProps {
  data: TTimelineData[];
  currentIndex: number;
  onClick: (index: number) => void;
  className?: string;
}

const HorizontalPagination = ({
  data,
  currentIndex,
  onClick,
  className,
}: IHorizontalPaginationProps) => {
  return (
    <div className={clsx(styles["horizontal-pagination"], className)}>
      {data.map((item, index) => (
        <RoundButton
          size="xs"
          key={item.id}
          onClick={() => onClick(index)}
          className={clsx(
            styles["horizontal-pagination_btn"],
            currentIndex === index && styles.button_active
          )}
        />
      ))}
    </div>
  );
};

export default HorizontalPagination;
