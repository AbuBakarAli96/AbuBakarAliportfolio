import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  projects: Array<any> = [
    {
      name: "Personal Portfolio Website",
      description: "A modern bento-style personal portfolio created to present my skills, education, projects and contact links with a professional BakarCode identity.",
      image: "assets/img/portfolio.webp",
      github: "https://github.com/AbuBakarAli96",
      view: false,
      status: true,
      date: "2026",
      demo: false,
      personal: true,
      tech: [
        { name: "HTML5", image: "assets/img/html5.svg" },
        { name: "CSS3", image: "assets/img/css3.svg" },
        { name: "JavaScript", image: "assets/img/js.svg" },
        { name: "VS Code", image: "assets/img/vscode.svg" }
      ]
    },
    {
      name: "BakarCode Learning Platform",
      description: "A coding and learning platform concept for organizing programming notes, C++ practice, web development learning, AI prompting resources and student projects.",
      image: "assets/img/instagram.webp",
      github: "https://github.com/AbuBakarAli96",
      view: "https://www.instagram.com/abubakarali_offical",
      status: true,
      date: "2026",
      demo: true,
      personal: true,
      tech: [
        { name: "GitHub", image: "assets/img/github.svg" },
        { name: "HTML", image: "assets/img/html5.svg" },
        { name: "Prompting", image: "assets/img/prompting.svg" }
      ]
    },
    {
      name: "Rescue Route Game",
      description: "A creative logic-based game concept focused on problem solving, route planning, game idea development and interactive thinking.",
      image: "assets/img/qrcode-page.webp",
      github: "https://github.com/AbuBakarAli96",
      view: false,
      status: true,
      date: "2026",
      demo: true,
      personal: true,
      tech: [
        { name: "C++", image: "assets/img/devcpp.svg" },
        { name: "Logic", image: "assets/img/js.svg" },
        { name: "Problem Solving", image: "assets/img/prompting.svg" }
      ]
    },
    {
      name: "Cursor Control System",
      description: "A project concept related to controlling cursor movement through programmed logic or system interaction, showing automation and control-system thinking.",
      image: "assets/img/doodle.png",
      github: "https://github.com/AbuBakarAli96",
      view: false,
      status: true,
      date: "2026",
      demo: true,
      personal: true,
      tech: [
        { name: "C++", image: "assets/img/devcpp.svg" },
        { name: "Automation", image: "assets/img/pulse.svg" },
        { name: "Logic", image: "assets/img/js.svg" }
      ]
    },
    {
      name: "Excel Crop Care Website",
      description: "A modern agriculture/business website project for Excel Crop Care with product sections, company information, attractive UI cards and farmer-friendly website structure.",
      image: "assets/img/excel-crop-care.svg",
      github: "https://github.com/AbuBakarAli96",
      view: false,
      status: true,
      date: "2026",
      demo: true,
      personal: true,
      tech: [
        { name: "HTML5", image: "assets/img/html5.svg" },
        { name: "CSS3", image: "assets/img/css3.svg" },
        { name: "JavaScript", image: "assets/img/js.svg" }
      ]
    },
    {
      name: "AI Prompting Workflow",
      description: "A creative AI prompting project focused on structured prompts for video concepts, image references, storytelling, content planning and AI-assisted creative workflows.",
      image: "assets/img/quotes.webp",
      github: false,
      view: false,
      status: true,
      date: "2026",
      demo: true,
      personal: true,
      tech: [
        { name: "Prompting", image: "assets/img/prompting.svg" },
        { name: "ChatGPT", image: "assets/img/openai.svg" },
        { name: "LLMs", image: "assets/img/llm.svg" }
      ]
    }
  ];
}
