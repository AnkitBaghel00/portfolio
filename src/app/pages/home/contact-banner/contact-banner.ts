import { Component } from '@angular/core';
import { SITE } from '../../../data/site';

@Component({
  imports: [],
  selector: 'app-contact-banner',
  styleUrl: './contact-banner.css',
  templateUrl: './contact-banner.html',
})
export class ContactBanner {
  site = SITE;
}
