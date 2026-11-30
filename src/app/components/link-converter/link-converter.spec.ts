import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkConverter } from './link-converter';

describe('LinkConverter', () => {
  let component: LinkConverter;
  let fixture: ComponentFixture<LinkConverter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinkConverter],
    }).compileComponents();

    fixture = TestBed.createComponent(LinkConverter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
