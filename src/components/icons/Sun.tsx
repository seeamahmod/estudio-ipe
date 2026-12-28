import { Icon, type IconProps } from "./Icon";

export const SunIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="9" cy="9" r="4.25" data-part="disc" />
    <path data-part="rays" d="M9 1.25v1M14.48 3.52l-.707.707M16.75 9h-1M14.48 14.48l-.707-.707M9 16.75v-1M3.52 14.48l.707-.707M1.25 9h1M3.52 3.52l.707.707" />
  </Icon>
);
