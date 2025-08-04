import Btn from "@mui/material/Button";
import { ButtonVariants } from "./ButtonStyles";
import type { ButtonProps } from "@mui/material/Button";
import { ReactNode } from "react";

type BtnVariant = keyof typeof ButtonVariants;

interface Props {
  children?: ReactNode;
  variantType?: BtnVariant;
  variant?: ButtonProps["variant"];
  startIcon?: ReactNode;
  endIcon?: ReactNode;

  // icon?: React.ReactNode;
  // iconPosition?: "none" | "left" | "right" | "only";
  // onClick?: () => void;
}
export function BtnUsage({
  children,
  variantType = "Primary",
  variant = "outlined",
  startIcon,
  endIcon,
}: // onClick,
Props) {
  return (
    <Btn
      sx={ButtonVariants[variantType]}
      disableRipple
      variant={variant}
      startIcon={startIcon}
      endIcon={endIcon}
      // iconPosition
      // onClick={onClick}
    >
      {children}
    </Btn>
  );
}
