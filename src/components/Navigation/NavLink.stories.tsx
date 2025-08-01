import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import NavLink from "./NavLink";

const meta: Meta<typeof NavLink> = {
  title: "Navigation/NavLink",
  component: NavLink,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof NavLink>;

export const Default: Story = {
  args: {
    // props для компонента, якщо є
  },
};
