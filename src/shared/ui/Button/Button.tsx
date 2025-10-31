import clsx from "clsx";
import styles from "./button.module.scss";
import { JSX } from "react";

type TButtonProps = {
  type?: "button" | "submit" | "reset";
  className?: string;
} & Omit<React.ComponentPropsWithRef<"button">, "type" | "className">;

//Если потребуется, то можно в дальнейшем создать еще кнопки, например квадратные
const ButtonBase = ({ type = "button", className, ...rest }: TButtonProps) => {
  return <button type={type} className={className} {...rest}></button>;
};

type TRoundButtonProps = TButtonProps & {
  size?: "xs" | "sm" | "md" | "lg";
  children?: JSX.Element;
  className?: string;
};

const RoundButton = ({
  size,
  children,
  className,
  ...rest
}: TRoundButtonProps) => {
  return (
    <ButtonBase
      className={clsx(
        styles.btn,
        styles[`btn--round`],
        styles[`btn--round-${size}`],
        className
      )}
      {...rest}
    >
      {children}
    </ButtonBase>
  );
};

export default RoundButton;
