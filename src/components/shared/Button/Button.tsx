import Btn from "@mui/material/Button";
import { ButtonVariants } from "./ButtonStyles";
import type { ButtonProps } from "@mui/material/Button";
import { ReactNode } from "react";
import { IconMap, IconName } from "@/assets/icons/IconMap";

type BtnVariant = keyof typeof ButtonVariants;

interface Props {
  children?: ReactNode;
  variantType?: BtnVariant;
  variant?: ButtonProps["variant"];
  startIcon?: IconName;
  endIcon?: IconName;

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
      startIcon={startIcon ? IconMap[startIcon] : undefined}
      endIcon={endIcon ? IconMap[endIcon] : undefined}
      // iconPosition
      // onClick={onClick}
    >
      {children}
    </Btn>
  );
}
