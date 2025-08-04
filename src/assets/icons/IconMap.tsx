

import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebook, FaTrashAlt } from "react-icons/fa";

export const IconMap = {
  google: <FcGoogle size={20} />,
  facebook: <FaFacebook size={20} />,
  apple: <FaApple size={20} />,
  trash: <FaTrashAlt size={20} />,
} as const;

export type IconName = keyof typeof IconMap;
