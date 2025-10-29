import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PedidoStatus } from './pedido-status';

describe('PedidoStatus', () => {
  let component: PedidoStatus;
  let fixture: ComponentFixture<PedidoStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PedidoStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PedidoStatus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
