import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkConverterComponent } from './link-converter';

describe('LinkConverter', () => {
  let component: LinkConverterComponent;
  let fixture: ComponentFixture<LinkConverterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinkConverterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LinkConverterComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
