import { Component } from '@angular/core';
// CommonModule é necessário para diretivas básicas do Angular
import { CommonModule } from '@angular/common'; 
// IonicModule é necessário para todos os componentes do Ionic (ion-header, ion-button, etc.)
// NavController é a ferramenta que usamos para navegar entre as páginas
import { IonicModule, NavController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  // 1. Marcar o componente como 'standalone: true' é crucial
  standalone: true,
  // 2. A seção 'imports' diz ao Angular quais módulos este componente usa.
  //    Sem isso, o Angular não reconhece as tags do Ionic no seu HTML.
  imports: [IonicModule, CommonModule], 
})
export class HomePage {

  // 3. Injetar o NavController no construtor para que possamos usá-lo.
  //    O 'private' cria e atribui a variável 'navController' automaticamente.
  constructor(private navController: NavController) {}

  // 4. Esta é a função que o seu botão chama com (click)="irParaSobre()"
  irParaSobre() {
    // Esta linha diz ao app para navegar para a página definida na rota '/about'
    this.navController.navigateForward('/about');
    console.log('Tentando navegar para a página Sobre...'); // Adicionei um log para teste
  }
}

