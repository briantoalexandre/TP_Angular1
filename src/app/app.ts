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
    let titleElement = document.getElementById("title");
    let paragraphElement = document.getElementById("paragraph");
;



    setInterval(() => {
      this.currentHour.set(new Date().toLocaleTimeString());
      
      if (Math.floor(Math.random() * 10) % 2 === 0) {
        document.body.removeAttribute("background-image");
        document.body.style = this.getLinearGradient(); }
      else {
        document.body.style.backgroundImage = `portrait.jpg`;
      }
      
      titleElement!.style.color = this.getRandomHSLColor();
      paragraphElement!.style.color = this.getRandomHSLColor();
      


      
    }, 1000);
  }

  getIp() {
    this.ipService.getIpAddress().subscribe({
      next: (response: { ip: string }) => {
        this.ipAddress.set(response.ip);
      }
    });
  }
  getLinearGradient() {
    let nColor = Math.floor(Math.random() * 5);
      if (nColor < 3) {
        nColor = 3;
      }
      let string = `background:linear-gradient(${Math.floor(Math.random() * 360)}deg,`;
      let pourcentage = 0
      for (let i = 0; i < nColor; i++) {
        pourcentage = ((Math.floor(Math.random() * 100) / nColor) + pourcentage);
        string += `${this.getRandomHSLColor()} ${pourcentage}%`;
        if (i < nColor - 1) {
          string += `,`;
        }
      }
      string += `);`;
      return string;
  }

  getRandomHSLColor() {
    return `hsl(${Math.floor(Math.random() * 360)}, 100%, 50%)`;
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
  }*/
}

