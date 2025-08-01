import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Navigation from "./Navigation";

const meta: Meta<typeof Navigation> = {
  title: "Navigation",
  component: Navigation,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Navigation>;

export const Default: Story = {
  args: {
    // props для компонента, якщо є
  },
};
