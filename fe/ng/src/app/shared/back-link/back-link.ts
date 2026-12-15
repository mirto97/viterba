// back-link.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Freccia di ritorno alla home per le pagine interne */
@Component({
  selector: 'app-back-link',
  imports: [RouterLink],
  templateUrl: './back-link.html',
  styleUrl: './back-link.css',
})
export class BackLink {}