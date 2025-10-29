import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
}
)
export class Logar {
  private logarUrl = 'https://jsonplaceholder.typicode.com/posts';

  constructor(private http: HttpClient) { }

  logarRe(email: string, password: string): Observable<any> {
     return this.http.post(this.logarUrl, {email, password});
  }
}
