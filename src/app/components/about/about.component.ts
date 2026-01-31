import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html'
})
export class AboutComponent {
  education = {
    degree: 'B.S. in Computer Science',
    faculty: 'Faculty of Computers and Information, Menoufia University',
    years: '2021 - 2025'
  };

  experiences = [
    {
      title: 'Open Source Student',
      company: 'ITI',
      period: 'Present'
    },
    {
      title: 'Remote Open Source Developer',
      company: 'Shipd',
      period: '2024 - Present'
    }
  ];

  cvPath: string = 'Salma_Yasser_Resume.pdf';
}
