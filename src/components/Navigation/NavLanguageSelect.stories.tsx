
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import LanguageSelect from "./NavLanguageSelect";

const meta: Meta<typeof LanguageSelect> = {
  title: "Navigation/NavLanguageSelect",
  component: LanguageSelect,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof LanguageSelect>;

export const Default: Story = {
  args: {
    // props для компонента, якщо є
  },
};
