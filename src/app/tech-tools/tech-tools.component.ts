import { Component } from '@angular/core';

@Component({
  selector: 'app-tech-tools',
  standalone: true,
  imports: [],
  templateUrl: './tech-tools.component.html',
  styleUrl: './tech-tools.component.css'
})
export class TechToolsComponent {
  tools: string = `I actively use and learn tools for programming fundamentals, frontend layouts, C++ practice, AI prompting, LLM workflows and creative technical projects. My toolkit supports my journey as a BS Data Science student, frontend learner, C++ programmer and prompt engineer.`;
  items: Array<any> = [
    { name: "C++", description: 'Programming language I use for fundamentals, OOP, logic building and problem solving.', link: 'https://isocpp.org/', image: 'assets/img/vscode.svg' },
    { name: "OOP", description: 'Object-Oriented Programming concepts including classes, objects, inheritance, polymorphism and abstraction.', link: 'https://en.wikipedia.org/wiki/Object-oriented_programming', image: 'assets/img/typescript.svg' },
    { name: "Dev C++", description: 'Compiler/IDE used for basic C++ practice, university programming tasks and logic-building exercises.', link: 'https://sourceforge.net/projects/orwelldevcpp/', image: 'assets/img/devcpp.svg' },
    { name: "HTML5", description: 'Used to structure website pages, portfolio sections and frontend layouts.', link: 'https://developer.mozilla.org/en-US/docs/Web/HTML', image: 'assets/img/html5.svg' },
    { name: "CSS3", description: 'Used to style responsive, modern and attractive website designs.', link: 'https://developer.mozilla.org/en-US/docs/Web/CSS', image: 'assets/img/css3.svg' },
    { name: "JavaScript", description: 'Used for interactivity, dynamic sections and web development basics.', link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', image: 'assets/img/js.svg' },
    { name: "Python", description: 'Learning Python basics for future data analysis, automation and data science work.', link: 'https://www.python.org/', image: 'assets/img/python.svg' },
    { name: "VS Code", description: 'My main coding editor for web development, notes, experiments and programming practice.', link: 'https://code.visualstudio.com/', image: 'assets/img/vscode.svg' },
    { name: "GitHub", description: 'Used to publish code, manage projects and build a professional developer profile.', link: 'https://github.com/AbuBakarAli96', image: 'assets/img/github.svg' },
    { name: "ChatGPT", description: 'I use ChatGPT for learning support, debugging help, portfolio planning, content structure, idea generation and AI-assisted project workflows.', link: 'https://chatgpt.com/', image: 'assets/img/openai.svg' },
    { name: "Prompt Engineering", description: 'Used to create clear, structured prompts for AI visuals, videos, coding help, storytelling and creative automation.', link: 'https://en.wikipedia.org/wiki/Prompt_engineering', image: 'assets/img/prompting.svg' },
    { name: "Claude AI", description: 'Used for writing support, code understanding, planning, document structuring and creative project refinement.', link: 'https://claude.ai/', image: 'assets/img/claude.svg' },
    { name: "LLMs", description: 'Learning how large language models support coding, research, content creation, automation and productivity.', link: 'https://en.wikipedia.org/wiki/Large_language_model', image: 'assets/img/llm.svg' }
  ];
}
