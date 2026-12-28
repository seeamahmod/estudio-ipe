import { Icon, type IconProps } from "./Icon";

export const SeedlingIcon = (props: IconProps) => (
  <Icon {...props}>
    <line data-part="stem" x1="9" y1="15.25" x2="9" y2="10" />
    <path data-part="leaf" d="m9,8.25h-1.25c-2.761,0-5-2.239-5-5h0v-.5h2.25c2.209,0,4,1.791,4,4v1.5Z" />
    <path data-part="leaf" d="m11.999,9.935c1.8984-.7091,3.251-2.5397,3.251-4.685h0v-.5h-2.25c-2.209,0-4,1.791-4,4v1.5" />
  </Icon>
);
