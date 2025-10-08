import type { RefObject, MouseEvent } from "react";

type t_MyButtonTypes = "button" | "reset" | "submit" | undefined;

type t_BtnTheme =
  | "accent"
  | "danger"
  | "warning"
  | "success"
  | "disabled"
  | undefined;

type t_BtnRef = RefObject<HTMLButtonElement>;

interface i_Button {
  children: React.ReactNode;
  handleClick: (e?: MouseEvent<HTMLButtonElement>) => void;
  isDisabled?: boolean;
  theme?: t_BtnTheme;
  btnType?: t_MyButtonTypes;
  withRef?: t_BtnRef;
}

function Button({
  children,
  handleClick,
  isDisabled,
  theme,
  btnType,
  withRef,
}: i_Button) {
  const defaultTheme = !theme ? "" : theme;
  const defaultBtnType = !btnType ? "button" : btnType;
  return (
    <button
      onClick={handleClick}
      disabled={isDisabled}
      className={`btn ${defaultTheme}`}
      type={defaultBtnType}
      ref={withRef}
      role="button"
    >
      {children}
    </button>
  );
}

export default Button;
