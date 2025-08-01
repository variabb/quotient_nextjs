// SignInBtn.stories.tsx
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import SignUpBtn from "./SignUpBtn";

const meta: Meta<typeof SignUpBtn> = {
  title: "Navigation/Auth/SignUpBtn",
  component: SignUpBtn,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof SignUpBtn>;

export const Default: Story = {
  args: {
    // props для компонента, якщо є
  },
};
