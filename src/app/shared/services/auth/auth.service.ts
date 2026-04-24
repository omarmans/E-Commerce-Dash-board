import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SignUpRequest } from '../../models/signup.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private api = 'https://your-api.com/auth';

  constructor(private http: HttpClient) {}

  signUp(data: SignUpRequest): Observable<any> {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, value as any);
      }
    });

    return this.http.post(`${this.api}/signup`, formData);
  }
}
