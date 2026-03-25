import { Component, OnInit } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { PalavraService } from '../services/palavra.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, JsonPipe],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  palavras: any[] = [];

  constructor(private palavraService: PalavraService) { }

  ngOnInit() {
    this.palavraService.listarPalavras().subscribe(
      data => {
        this.palavras = data;
        console.log('Palavras:', data);
      },
      error => console.error('Erro:', error)
    );
  }
}