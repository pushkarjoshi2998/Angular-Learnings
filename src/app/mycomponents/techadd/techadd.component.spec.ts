import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechaddComponent } from './techadd.component';

describe('TechaddComponent', () => {
  let component: TechaddComponent;
  let fixture: ComponentFixture<TechaddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechaddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechaddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
