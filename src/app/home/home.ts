import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HorizontalAlignment, PositionSettings, VerticalAlignment } from '@infragistics/igniteui-angular/core';
import { IgxTooltipDirective, IgxTooltipTargetDirective } from '@infragistics/igniteui-angular/directives';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxTooltipDirective, IgxTooltipTargetDirective],
})
export class Home {
  protected readonly tooltipPositionSettings: PositionSettings = {
    horizontalDirection: HorizontalAlignment.Right, // 表示の方向
    horizontalStartPoint: HorizontalAlignment.Right, // 表示の開始位置
    verticalDirection: VerticalAlignment.Top, // 表示の方向
    verticalStartPoint: VerticalAlignment.Top, // 表示の開始位置
  };
}
