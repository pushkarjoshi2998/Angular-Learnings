import { Component, Output, EventEmitter } from '@angular/core';
import { Technology } from '../../technology';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-techadd',
  imports: [FormsModule],
  templateUrl: './techadd.component.html',
  styleUrl: './techadd.component.css'
})
export class TechaddComponent {
  title!: string;
  desc!: string;
  @Output() newtechdetails = new EventEmitter<Technology>();
  onSubmit() {
    const newTech = {
      sno: 0,
      name: this.title,
      description: this.desc,
      difficulty: 0,
      active: true
    };
    this.newtechdetails.emit(newTech);
  }
}
