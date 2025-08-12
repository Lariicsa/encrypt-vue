/** @type { import('@storybook/vue3-vite').Preview } */
import '../src/assets/main.css'; // Ajusta esta ruta según tu estructura
import 'tailwindcss/tailwind.css'

const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
};

export default preview;
