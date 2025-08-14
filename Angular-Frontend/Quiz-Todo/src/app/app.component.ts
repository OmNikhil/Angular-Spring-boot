import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Quiz-Todo';

  isstartquiz = false;
  currenQuestionIndex: any = 0;
  useranswer: any[] = [];
  scorevalue: number = 0;
  isAnswer=false;

  // Starts or restarts the quiz
  startquiz() {
    this.isstartquiz = true;          // Mark quiz as started
    this.currenQuestionIndex = 0;    // Reset question index to first question
    this.useranswer = [];            // Clear previous answers
    this.scorevalue = 0;             // Reset score
  }

  questions = [
    {
      question: 'What is the capital of Haryana?',
      options: ['Yamunanagar', 'Panipat', 'Gurgaon', 'Chandigarh'],
      answer: 3,    
    },
    {
      question: 'What is the capital of Punjab?',
      options: ['Patiala', 'Ludhiana', 'Amritsar', 'Chandigarh'],
      answer: 3,
    },
    {
      question: 'What is the capital of India?',
      options: ['Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
      answer: 0,
    },
    {
      question: 'What is the capital of Uttarakhand?',
      options: ['Roorkee', 'Haridwar', 'Dehradun', 'Nainital'],
      answer: 2,
    },
    {
      question: 'What is the capital of Uttar Pradesh?',
      options: ['GB Nagar', 'Lucknow', 'Prayagraj', 'Agra'],
      answer: 1,
    }
  ];

  nextquiz() {
    if (this.currenQuestionIndex < this.questions.length - 1) {
      this.currenQuestionIndex++;
    }
  }

  backquiz() {
    if (this.currenQuestionIndex > 0) {
      this.currenQuestionIndex--;
    }
  }

  submitquiz() {
    this.scorevalue = 0; // Reset score

    this.useranswer.forEach((userAns: any, index: any) => {
      if (userAns == this.questions[index].answer) {
        this.scorevalue++;
      }
    });
  }
}
