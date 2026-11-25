import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'alarm-clock'
  | 'check'
  | 'pause'
  | 'play'
  | 'rotate-ccw'
  | 'settings-2'
  | 'volume-2'
  | 'volume-x'
  | 'x';

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'inline-grid place-items-center',
    '[attr.aria-hidden]': 'true',
  },
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input<number>(18);
  readonly strokeWidth = input<number>(2);
  readonly filled = input<boolean>(false);
}
