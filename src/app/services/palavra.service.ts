import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PalavraService {
  private apiUrl = 'http://localhost:8080/palavras';

  constructor(private http: HttpClient) { }

  listarPalavras(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}
