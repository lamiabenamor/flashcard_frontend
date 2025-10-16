import { Component } from '@angular/core';
import { FlashcardService } from '../services/flashcard.service';
import { AlertController } from '@ionic/angular';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {flashcards: any[] = [];
  newFlashcard: { question: string; answer: string } = { question: '', answer: '' };
  currentIndex: number = 0;
  isModalOpen: boolean = false;

  constructor(private flashcardService: FlashcardService) {}

  ngOnInit() {
    this.loadFlashcards();
  }

  loadFlashcards() {
    this.flashcardService.getFlashcards().subscribe({
      next: (response) => {
        if (response.data && Array.isArray(response.data)) {
          this.flashcards = response.data.map((card) => ({
            ...card,
            isFlipped: false,
          }));
        }
      },
      error: (error) => console.error('Error fetching flashcards:', error),
    });
  }

  toggleFlip(index: number) {
    this.flashcards[index].isFlipped = !this.flashcards[index].isFlipped;
  }

  navigateToCard(direction: number) {
    const newIndex = this.currentIndex + direction;
    if (newIndex >= 0 && newIndex < this.flashcards.length) {
      this.currentIndex = newIndex;
    }
  }

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

addFlashcard() {
    if (this.newFlashcard.question && this.newFlashcard.answer) {
      this.flashcardService.createFlashcard(this.newFlashcard).subscribe({
        next: () => {
          this.loadFlashcards();
          this.closeModal();
          this.resetNewFlashcard(); 
        },
        error: (error) => console.error('Error adding flashcard:', error),
      });
    }
  }

resetNewFlashcard() {
  this.newFlashcard = { question: '', answer: '' };
}
}