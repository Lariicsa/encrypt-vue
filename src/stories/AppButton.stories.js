import AppButton from '@/components/AppButton.vue';

export default {
  title: 'Atom Components/AppButton',
  component: AppButton,
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: { type: 'select' },
      options: ['peach', 'pink', 'blue', 'disabled'],
      description: 'Button color variant',
      table: {
        defaultValue: { summary: 'peach' }
      }
    },
    size: {
      control: { type: 'select' },
      options: ['lg', 'md', 'sm'],
      description: 'Button size variant',
      table: {
        defaultValue: { summary: 'lg' }
      }
    },
    isLink: {
      control: { type: 'boolean' },
      description: 'Is Anchor or not',
      table: {
        defaultValue: { summary: false }
      }
    },
    link: {
      control: { type: 'text' },
      description: 'URL when isLink is true',
      table: {
        defaultValue: { summary: '/' }
      }
    },
    isRoute: {
      control: { type: 'boolean' },
      description: 'Use Vue Router navigation',
      table: {
        defaultValue: { summary: false }
      }
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disable the button',
      table: {
        defaultValue: { summary: false }
      }
    },
    click: {
      action: 'clicked',
      description: 'Emitted when button is clicked'
    }
  },
  args: {
    default: 'Click me'
  }
};

const Template = (args) => ({
  components: { AppButton },
  setup() {
    return { args };
  },
  template: `
    <AppButton v-bind="args" @click="args.click">
      {{ args.default }}
    </AppButton>
  `,
});

export const Peach = Template.bind({});
Peach.args = {
  color: 'peach',
  default: 'Peach Button'
};

export const Pink = Template.bind({});
Pink.args = {
  color: 'pink',
  default: 'Pink Button'
};

export const Blue = Template.bind({});
Blue.args = {
  color: 'blue',
  default: 'Blue Button'
};

export const Disabled = Template.bind({});
Disabled.args = {
  color: 'peach',
  disabled: true,
  default: 'Disabled Button'
};

export const Large = Template.bind({});
Large.args = {
  size: 'lg',
  default: 'Large Button'
};

export const Medium = Template.bind({});
Medium.args = {
  size: 'md',
  default: 'Medium Button'
};

export const Small = Template.bind({});
Small.args = {
  size: 'sm',
  default: 'Small Button'
};

export const AsLink = Template.bind({});
AsLink.args = {
  isLink: true,
  link: 'https://example.com',
  default: 'Open Link'
};

export const Playground = Template.bind({});
Playground.args = {
  color: 'peach',
  size: 'lg',
  default: 'Try me!'
};
