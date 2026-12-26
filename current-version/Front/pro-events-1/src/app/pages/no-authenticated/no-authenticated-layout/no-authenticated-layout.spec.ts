import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoAuthenticatedLayout } from './no-authenticated-layout';

describe('NoAuthenticatedLayout', () => {
  let component: NoAuthenticatedLayout;
  let fixture: ComponentFixture<NoAuthenticatedLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoAuthenticatedLayout],
    }).compileComponents();

    fixture = TestBed.createComponent(NoAuthenticatedLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
