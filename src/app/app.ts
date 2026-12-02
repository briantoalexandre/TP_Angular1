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
  protected  currentHour = signal(new Date().toLocaleTimeString());
  

  ngOnInit() {
    this.getIp();

    setInterval(() => {
      this.currentHour.set(new Date().toLocaleTimeString());
      let nColor = Math.floor(Math.random() * 10);
      console.log("n coleur : "+nColor);
      if (nColor < 3) {
        nColor = 3;
      }
      let string = `background:linear-gradient(${Math.floor(Math.random() * 360)}deg,`;
      let pourcentage = 0
      for (let i = 0; i < nColor; i++) {
        pourcentage = ((Math.floor(Math.random() * 100) / nColor) + pourcentage);
        string += `hsl(${Math.floor(Math.random() * 360)}, 100%, 50%) ${pourcentage}%`;
        if (i < nColor - 1) {
          string += `,`;
        }
      }
      string += `);`;
      document.body.style = string;
      /*document.body.style = `background:linear-gradient(90deg, 
      hsl(${color1}, 100%, 50%) 19%, 
      hsl(${color2}, 100%, 50%) 25%, 
      hsl(${color3}, 100%, 50%) 67%,
      hsl(${5},      100%, 50%) 75%);`;*/


      
    }, 1000);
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