import { Component, OnInit } from '@angular/core';
import { Technology } from '../../technology';
import { EachTechItemComponent } from '../each-tech-item/each-tech-item.component';
import { NgIf } from '@angular/common';
import { TechaddComponent } from '../techadd/techadd.component';
@Component({
  selector: 'app-technology-list',
  standalone: true,
  imports: [EachTechItemComponent, TechaddComponent, NgIf],
  templateUrl: './technology-list.component.html',
  styleUrl: './technology-list.component.css'
})
export class TechnologyListComponent implements OnInit {
  technologies: Technology[]=[];
  selectedTechItem?: Technology;
  constructor() { }
  ngOnInit() {

    if (typeof localStorage !== 'undefined') {

      const localItem = localStorage.getItem('technologies');

      if (localItem) {
        this.technologies = JSON.parse(localItem);
      }

    }
  }
  onTechItemDetails(techitem: Technology) {
    this.selectedTechItem = techitem;
  }
  onTechItemAdded(techitem: Technology) {
    this.technologies.push(techitem);
    localStorage.setItem("technologies", JSON.stringify(this.technologies));
  }
  onTechItemDelete(techitem: Technology) {

    const index = this.technologies.indexOf(techitem);

    if (index !== -1) {
      this.technologies.splice(index, 1);

      localStorage.setItem(
        "technologies",
        JSON.stringify(this.technologies)
      );
    }
  }
}