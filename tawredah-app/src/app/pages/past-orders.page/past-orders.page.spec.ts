import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PastOrdersPage } from './past-orders.page';

describe('PastOrdersPage', () => {
  let component: PastOrdersPage;
  let fixture: ComponentFixture<PastOrdersPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PastOrdersPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PastOrdersPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
