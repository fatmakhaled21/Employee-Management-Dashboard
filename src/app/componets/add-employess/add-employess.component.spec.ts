import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEmployessComponent } from './add-employess.component';

describe('AddEmployessComponent', () => {
  let component: AddEmployessComponent;
  let fixture: ComponentFixture<AddEmployessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEmployessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEmployessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
