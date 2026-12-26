import { Component } from '@angular/core';
import { SITE } from '../../data/site';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  year = new Date().getFullYear();
  site = SITE;
}
