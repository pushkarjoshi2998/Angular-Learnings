import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EachTechItemComponent } from './each-tech-item.component';

describe('EachTechItemComponent', () => {
  let component: EachTechItemComponent;
  let fixture: ComponentFixture<EachTechItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EachTechItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EachTechItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
