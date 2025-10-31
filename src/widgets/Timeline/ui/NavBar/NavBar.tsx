import { RoundButton } from "@shared-ui/Button";
import { Typography } from "@shared-ui/Typography";
import Arrow from "@images/arrow.svg";
import styles from "./navBar.module.scss";
import { useEffect, useState } from "react";

const padNumber = (num: number): string => num.toString().padStart(2, "0");

interface INavBarProps {
  currentIndex: number;
  totalIndexes: number;
  onClick: (index: number) => void;
}

const NavBar = ({ currentIndex, totalIndexes, onClick }: INavBarProps) => {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    setIsBeginning(currentIndex === 0);
    setIsEnd(currentIndex === totalIndexes - 1);
  }, [currentIndex, totalIndexes]);

  const incrementIndex = () => {
    onClick(currentIndex + 1);
  };

  const decrementIndex = () => {
    onClick(currentIndex - 1);
  };

  return (
    <div className={styles["nav-bar"]}>
      <Typography as="span" variant="text_sm">
        {`${padNumber(currentIndex + 1)}/${padNumber(totalIndexes)}`}
      </Typography>
      <div className={styles["nav-buttons"]}>
        <RoundButton
          size="md"
          disabled={isBeginning}
          data-dir="prev"
          onClick={decrementIndex}
          className={styles["nav-button"]}
        >
          <Arrow className={styles["nav-button_content"]} />
        </RoundButton>
        <RoundButton
          size="md"
          disabled={isEnd}
          data-dir="next"
          onClick={incrementIndex}
          className={styles["nav-button"]}
        >
          <Arrow className={styles["nav-button_content"]} />
        </RoundButton>
      </div>
    </div>
  );
};

export default NavBar;
