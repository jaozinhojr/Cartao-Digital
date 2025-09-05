import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular'; // Adicione NavController se for usar o botão de voltar explícito

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule], // Precisa dos imports aqui também!
})
export class AboutPage {

  constructor(private navController: NavController) { }

  // Função para o botão de voltar explícito
  voltarParaHome() {
    this.navController.navigateBack('/home');
  }
}
