import { Injectable, NgZone } from '@angular/core';
import { Subject } from 'rxjs';

declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

export interface SpeechResult {
  text: string;
  isFinal: boolean;
}

@Injectable({ providedIn: 'root' })
export class SpeechService {
  private recognition: any | null = null;
  private listening = false;

  readonly results$ = new Subject<SpeechResult>();
  readonly listening$ = new Subject<boolean>();

  constructor(private zone: NgZone) {}

  speak(text: string): void {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported in this browser.');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  startListening(): void {
    if (this.listening) {
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn('Web Speech API is not available in this browser.');
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.lang = 'en-US';

    this.recognition.onstart = () => {
      this.zone.run(() => {
        this.listening = true;
        this.listening$.next(true);
      });
    };

    this.recognition.onresult = (event: any) => {
      this.zone.run(() => {
        let transcript = '';
        let final = false;
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            final = true;
          }
        }
        this.results$.next({ text: transcript.trim(), isFinal: final });
      });
    };

    this.recognition.onerror = () => {
      this.zone.run(() => {
        this.stopListening();
      });
    };

    this.recognition.onend = () => {
      this.zone.run(() => {
        this.stopListening();
      });
    };

    this.recognition.start();
  }

  stopListening(): void {
    if (!this.listening) {
      return;
    }
    this.listening = false;
    this.listening$.next(false);
    if (this.recognition) {
      this.recognition.stop();
      this.recognition = null;
    }
  }
}

