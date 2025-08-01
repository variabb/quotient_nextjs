// SignInBtn.stories.tsx
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import SignInBtn from "./SignInBtn";

const meta: Meta<typeof SignInBtn> = {
  title: "Navigation/Auth/SignInBtn", 
  component: SignInBtn,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof SignInBtn>;

export const Default: Story = {
  args: {
    // props для компонента, якщо є
  },
};
