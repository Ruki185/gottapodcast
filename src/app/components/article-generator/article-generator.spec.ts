import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArticleGeneratorComponent } from './article-generator';

describe('ArticleGeneratorComponent', () => {
  let component: ArticleGeneratorComponent;
  let fixture: ComponentFixture<ArticleGeneratorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticleGeneratorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ArticleGeneratorComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
