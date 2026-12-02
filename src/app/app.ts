import { Component, signal, inject } from '@angular/core';
import { IpService } from './service/ip-service'; 

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projet1');
  private readonly ipService = inject(IpService);

  protected readonly ipAddress = signal("Ip Inconnue");
  protected readonly currentHour = signal(new Date().toLocaleTimeString());

  ngOnInit() {
    this.getIp();
  }

  getIp() {
    this.ipService.getIpAddress().subscribe({
      next: (response: { ip: string }) => {
        this.ipAddress.set(response.ip);
      }
    });
  }
} 



/*

  ngOnInit() {
    this.getIp();

    this.intervalId = setInterval(() => {
      this.currentDate.set(new Date());
    }, 60000);
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  getIp() {
    this.ipService.getIpAddress().subscribe({
      next: (response: { ip: string }) => {
        this.ipAddress.set(response.ip);
      },
      error: (error) => {
        console.error('Erreur IP :', error);
      }
    });
  }
}

*/