import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TimestampConverterComponent } from './timestamp-converter';

describe('TimestampConverter', () => {
  let component: TimestampConverterComponent;
  let fixture: ComponentFixture<TimestampConverterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimestampConverterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TimestampConverterComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
