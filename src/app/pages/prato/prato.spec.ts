import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Prato } from './prato';

describe('Prato', () => {
  let component: Prato;
  let fixture: ComponentFixture<Prato>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Prato]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Prato);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
