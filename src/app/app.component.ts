import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppLayoutComponent } from './layouts/app-layout/app-layout.component';
import { UiKitComponent } from './features/ui-kit/ui-kit.component';

@Component({
  imports: [RouterOutlet, AppLayoutComponent, UiKitComponent],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class AppComponent {}
