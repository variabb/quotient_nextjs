import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import SearchBtn from "./NavSearchBtn";

const meta: Meta<typeof SearchBtn> = {
  title: "Navigation/NavSearchBtn",
  component: SearchBtn,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof SearchBtn>;

export const Default: Story = {
  args: {
    // props для компонента, якщо є
  },
};
