import { Component, Input,Output, EventEmitter } from '@angular/core';
import { Technology } from '../../technology';

@Component({
  selector: 'app-each-tech-item',
  standalone: true,
  imports: [],
  templateUrl: './each-tech-item.component.html',
  styleUrl: './each-tech-item.component.css'
})
export class EachTechItemComponent {
  @Input() techitem!: Technology;
  @Output() techitemdetails = new EventEmitter<Technology>();
  count=0;
  showDetails=false;
  onClick(techitem: Technology) {
    this.count++;
    this.techitemdetails.emit(techitem);
    this.showDetails=!this.showDetails;
  }

  @Output() techitemdelete = new EventEmitter<Technology>();
  onDelete(techitem: Technology) {
    this.techitemdelete.emit(techitem);
  }
}
