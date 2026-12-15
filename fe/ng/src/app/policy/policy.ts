import { Component } from '@angular/core';
import { BackLink } from '../shared/back-link/back-link';
import { POLICY_SECTIONS } from './policy-content';

@Component({
  selector: 'app-policy',
  imports: [BackLink],
  templateUrl: './policy.html',
  styleUrl: './policy.css',
})
export class Policy {
  protected readonly sections = POLICY_SECTIONS;
}