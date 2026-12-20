import {Component} from '@angular/core';

import {NavigationHistoryService} from './service/navigation-history.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  // Created here so it sees the first navigation (see NavigationHistoryService.canGoBack).
  constructor(_history: NavigationHistoryService) {
  }
}
