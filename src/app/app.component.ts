import { Component } from '@angular/core';
import { ConnectedPositioningStrategy, HorizontalAlignment, OverlaySettings, VerticalAlignment } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'igx-tooltip-position';

  tooltipOverlaySettings : OverlaySettings = {
    positionStrategy: new ConnectedPositioningStrategy({
      horizontalDirection: HorizontalAlignment.Right,//表示の方向
      horizontalStartPoint: HorizontalAlignment.Right,//表示の開始位置
      verticalDirection: VerticalAlignment.Top,//表示の方向
      verticalStartPoint: VerticalAlignment.Top//表示の開始位置
    })
  };
}
