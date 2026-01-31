import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  templateUrl: './portfolio.component.html'
})
export class PortfolioComponent {
  projects = [
    {
      name: 'Nexus Community',
      description: 'Team collaboration platform - Graduation Project',
      tech: 'Full Stack',
      github: 'https://github.com/SalmaYasserMoselhi/nexus-community',
    },
    {
      name: 'E-commerce Website',
      description: 'Online shopping platform with cart and filtering',
      tech: 'React & Tailwind',
      github: 'https://github.com/SalmaYasserMoselhi/E-commerce',
      demo: 'https://e-commerce-by-salma.netlify.app/'
    },
    {
      name: 'Forkify Recipe App',
      description: 'Recipe search with ingredient adjustments',
      tech: 'Vanilla JS & API',
      github: 'https://github.com/SalmaYasserMoselhi/Forkify-App',
      demo: 'https://forkify-app-by-salma.netlify.app'
    },
    {
      name: 'Food Delivery',
      description: 'Online food ordering platform',
      tech: 'React & Firebase',
      github: 'https://github.com/SalmaYasserMoselhi/FoodDelivery',
    },
    {
      name: 'Guess My Number',
      description: 'Funny guess the number game',
      tech: 'JavaScript',
      github: 'https://github.com/SalmaYasserMoselhi/Guess-My-Number-Game',
      demo: 'https://guess-my-number-salma.netlify.app/'
    },
    {
      name: 'Pig Game',
      description: 'Two-player dice game',
      tech: 'JavaScript',
      github: 'https://github.com/SalmaYasserMoselhi/Pig-Game',
      demo: 'https://pig-game-by-salma.netlify.app/'
    }
  ];
}
