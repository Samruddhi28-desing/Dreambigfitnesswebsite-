import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {FaqFooterComponent} from './components/faq-footer/faq-footer';
import {FreeTrialModalComponent} from './components/free-trial-modal/free-trial-modal';
import {HeaderComponent} from './components/header/header';
import {NavigationActionService} from './services/navigation-action.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    FaqFooterComponent,
    FreeTrialModalComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  readonly nav = inject(NavigationActionService);
}
