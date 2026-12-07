import { Component } from '@angular/core';
import { AppLayout } from './core/layout/app-layout/app-layout';
import { registerLocaleData } from '@angular/common';
import polishLocale from '@angular/common/locales/pl';

registerLocaleData(polishLocale, 'pl-PL');

@Component({
  imports: [AppLayout],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
}
