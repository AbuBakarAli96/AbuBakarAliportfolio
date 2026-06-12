import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  aboutIntro = `I am Abu Bakar Ali, a BS Data Science student at the University of the Punjab / FCIT. I enjoy building modern websites, solving C++ and OOP problems, learning data analysis, and creating AI prompting workflows. My goal is to become a professional Data Analyst and build a strong creative tech identity through BakarCode.`;

  education = [
    { title: 'BS Data Science', institute: 'University of the Punjab — FCIT / PUCIT', meta: 'Roll No: BSDSF25M018', icon: '🎓' },
    { title: 'ICS', institute: 'Perfect Academy Layyah', meta: 'Programming, logic and computer science basics', icon: '💻' },
    { title: 'Matriculation', institute: 'Government High School Shuh Wala', meta: 'Marks: 1026 / 1100', icon: '🏫' }
  ];

  focusAreas = [
    { title: 'Frontend Development', text: 'HTML, CSS, JavaScript, responsive layouts and modern portfolio design.', icon: 'assets/img/html5.svg' },
    { title: 'C++ / OOP Practice', text: 'Fundamentals, OOP concepts, logic building and problem solving.', icon: 'assets/img/devcpp.svg' },
    { title: 'Data Analyst Path', text: 'Python basics, analysis thinking, Excel, statistics and visualization concepts.', icon: 'assets/img/python.svg' },
    { title: 'AI Prompt Engineering', text: 'Creative prompting, ChatGPT workflows, Claude AI and LLM-based content systems.', icon: 'assets/img/prompting.svg' }
  ];

  strengths = [
    'Self-learning mindset',
    'Creative problem solving',
    'Consistency in practice',
    'Communication and teamwork',
    'Design sense with coding',
    'Career focus: Data Analyst'
  ];
}
