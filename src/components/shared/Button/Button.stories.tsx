import { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BtnUsage } from "./Button";
import {IconExample} from './IconExample'
const meta = {
  component: BtnUsage,
  tags: ["autodocs"],
  argTypes: {
    startIcon: {
      description: "Іконка зліва від тексту",
      control: { type: "object" },
    },
    endIcon: {
      description: "Іконка справа від тексту",
      control: { type: "object" },
    },
  },
} satisfies Meta<typeof BtnUsage>; //!!

export default meta;
type Story = StoryObj<typeof meta>; //!!

export const Primary: Story = {
  args: {
    variant: "contained",
    children: "Primary",
    variantType: "Primary",
  },
};

export const OutlinePrimary: Story = {
  args: {
    children: "Outline Primary",
    variantType: "OutlinePrimary",
  },
};

export const OutlineGray: Story = {
  args: {
    children: "Outline Gray",
    variantType: "OutlineGray",
  },
};
export const Borderless: Story = {
  args: {
    children: "Borderless",
    variantType: "Borderless",
  },
};

export const WithStartIcon: Story = {
  args: {
    children: "Зліва іконка",
    startIcon: <IconExample />,
    variantType: "OutlinePrimary",
  },
};
export const WithEndIcon: Story = {
  args: {
    children: "Справа іконка",
    endIcon: <IconExample />,
    variantType: "OutlinePrimary",
  },
};
export const OnlyIcon: Story = {
  args: {
    children: null,
    endIcon: <IconExample />,
    variantType: "OutlinePrimary",
  },
};