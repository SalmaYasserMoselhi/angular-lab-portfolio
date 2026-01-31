import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',           
  standalone: true,               
  templateUrl: './hero.component.html'
})
export class HeroComponent {
  name: string = 'Salma Yasser';
  jobTitle: string = 'Software Engineer';
}
