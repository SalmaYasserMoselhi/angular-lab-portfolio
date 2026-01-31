import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html'
})
export class SkillsComponent {
  skills = [
    { name: 'HTML/CSS', percent: 90 },
    { name: 'JavaScript', percent: 85 },
    { name: 'TypeScript', percent: 70 },
    { name: 'React', percent: 60 },
    { name: 'Node.js', percent: 95 }
  ];
}
