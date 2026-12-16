import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Freccia di ritorno per le pagine interne */
@Component({
  selector: 'app-back-link',
  imports: [RouterLink],
  templateUrl: './back-link.html',
  styleUrl: './back-link.css',
})
export class BackLink {
  readonly route = input('/');
  readonly label = input('Torna alla home');
}