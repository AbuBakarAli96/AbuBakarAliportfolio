import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import confetti from 'canvas-confetti';

@Component({
    selector: 'app-profile',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './profile.component.html',
    styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  showPopup = false;
  animatePopup = false;
  gridCols: string | undefined;
  currentMessage = 'Good Morning';
  private messages = [
    'Good Morning',
    'I build websites & apps',
    'I work in C++ and OOP',
    'BS Data Science student at PUCIT',
    'Learning Data Analysis',
    'Prompt Engineer & Creative Learner'
  ];

  celebrate() {
    confetti({ particleCount: 100, spread: 160, origin: { y: 0.6 } });
    setTimeout(() => confetti.reset(), 3000);
  }

  ngOnInit(): void {
    this.updateGridCols(window.innerWidth);
    this.currentMessage = this.getGreeting();
    setTimeout(() => {
      this.showPopup = true;
      setTimeout(() => { this.animatePopup = true; }, 50);
    }, 900);
    let i = 0;
    setInterval(() => {
      i = (i + 1) % this.messages.length;
      this.currentMessage = this.messages[i];
    }, 2200);
  }

  @HostListener('window:resize') onResize() { this.updateGridCols(window.innerWidth); }

  updateGridCols(windowWidth: number) {
    this.gridCols = windowWidth >= 1024 ? 'col-span-2' : windowWidth >= 640 ? 'col-span-2' : 'col-span-1';
  }

  getGreeting(): string {
    const currentHour = new Date().getHours();
    if (currentHour < 12) return 'Good Morning';
    if (currentHour < 18) return 'Good Afternoon';
    return 'Good Evening';
  }
}
