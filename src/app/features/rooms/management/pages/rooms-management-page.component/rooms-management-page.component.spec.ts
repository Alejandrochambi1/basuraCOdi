import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RoomsManagementPageComponent } from './rooms-management-page.component';

describe('RoomsManagementPageComponent', () => {
  let component: RoomsManagementPageComponent;
  let fixture: ComponentFixture<RoomsManagementPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoomsManagementPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RoomsManagementPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
