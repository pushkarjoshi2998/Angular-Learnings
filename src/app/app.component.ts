import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TechnologyListComponent } from './mycomponents/technology-list/technology-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TechnologyListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Angular-Learnings';
  constructor() {
    setTimeout(() => {
      this.title = 'Hacked?(maybe)';
    }, 2000);

    setTimeout(() => {
      this.title = "h̷̷̢̧̧̧̛̩͖̱͚͓͕̘͈͙̻̖̙̯̫̙̙̏̉̾͋̓̐̎ͯͯ̆ͤ̎͒̀̇̆͆̀̕̕͜͞a̸̲͖̼̜̗̝̋̾̑͂̈́ͯ̽́̒̆̽̄̌̊̇̒̾̔ͦ̕͠ç͍̮̣̠̈͋̿̉̚͡k̵̵̵̢̢̼͚̓̓̃̽͡ė̤̹̺̰͔̩̹̒ͮ͛̓͋̋̃̍̕͟ͅd̦͕̞̞͇̗̥̠̪̞͎̮̙̖̹̗͎̼̙̲̹̘̤͆̽ͭͯ̔̔͐ͩͧ̓̅̾̂̎̓̀ͨ̎̅͘̚͟͝ (pakka) (●'◡'●)";
    }, 10000);

  }
}