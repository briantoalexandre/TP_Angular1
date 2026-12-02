import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class IpService {
  private http = inject(HttpClient)
  
  getIpAddress(): Observable<{ ip: string }> {
    return this.http.get<{ ip: string }>("https://api.ipify.org/?format=json");
  }
}
