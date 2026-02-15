import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Request } from '../../models/request/request.model';

@Injectable({
  providedIn: 'root'
})
export class RequestService {

  private readonly apiUrl = `${environment.uri}/requests`;

  constructor(private http: HttpClient) { }

  create(data: { content: string }): Observable<Request> {
    return this.http.post<Request>(this.apiUrl, data);
  }
}
