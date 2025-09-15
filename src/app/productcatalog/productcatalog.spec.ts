import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Productcatalog } from './productcatalog';

describe('Productcatalog', () => {
  let component: Productcatalog;
  let fixture: ComponentFixture<Productcatalog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Productcatalog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Productcatalog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
