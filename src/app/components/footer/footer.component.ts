import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  email: string = 'salma.y.moselhi@gmail.com';
  
  socialLinks = [
    { icon: 'fab fa-facebook', url: 'https://facebook.com' },
    { icon: 'fab fa-github', url: 'https://github.com/SalmaYasserMoselhi' },
    { icon: 'fab fa-linkedin', url: 'https://www.linkedin.com/in/salma-yasser-moselhi/' }
  ];
}
