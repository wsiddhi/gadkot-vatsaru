import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-treks',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="top-categories">
      <h1>Top Fort Categories</h1>
      <div class="category-cards">
        <button
          *ngFor="let cat of categoryList"
          (click)="selectCategory(cat.key)"
          [class.active]="cat.key === selectedCategory"
          class="category"
        >
          {{ cat.label }}
        </button>
      </div>
    </section>

    <section class="fort-grid-section">
      <h2>{{ getCategoryTitle() }}</h2>
      <p class="intro-text">
        Explore the glorious forts of Maharashtra, organized by type.
      </p>

      <div class="fort-grid">
        <div
          class="fort-card"
          *ngFor="let fort of forts[selectedCategory]"
        >
          <div class="image-placeholder"></div>
          <div class="fort-info">
            <h3>{{ fort.title }}</h3>
            <span>{{ fort.status }}</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./treks.component.less'],
})
export class TreksComponent {
  selectedCategory = 'sea';

  categoryList = [
    { key: 'sea', label: 'Sea Forts' },
    { key: 'hill', label: 'Hill Forts' },
    { key: 'jungle', label: 'Jungle Forts' },
    { key: 'historical', label: 'Historical Forts' },
    { key: 'lesserKnown', label: 'Lesser Known Forts' },
  ];

  forts: Record<string, { title: string; status: string }[]> = {
    sea: [
      { title: 'Sindhudurg Fort', status: 'Accessible by Boat' },
      { title: 'Murud-Janjira', status: 'Stronghold on Water' },
      { title: 'Kolaba Fort', status: 'Walkable at Low Tide' },
    ],
    hill: [
      { title: 'Raigad Fort', status: 'Capital of Shivaji Maharaj' },
      { title: 'Rajgad Fort', status: 'Strategic Hilltop' },
      { title: 'Pratapgad', status: 'Site of Famous Battle' },
    ],
    jungle: [
      { title: 'Vasota Fort', status: 'In Dense Forest' },
      { title: 'Mahipatgad', status: 'Hidden Fort' },
      { title: 'Surgad', status: 'Surrounded by Jungle' },
    ],
    historical: [
      { title: 'Shivneri Fort', status: 'Birthplace of Shivaji Maharaj' },
      { title: 'Purandar Fort', status: 'Treaty Site with Mughals' },
      { title: 'Lohagad Fort', status: 'Well-Preserved Structures' },
    ],
    lesserKnown: [
      { title: 'Tung Fort', status: 'Steep and Narrow Trail' },
      { title: 'Hadsar Fort', status: 'Carved Steps and Caves' },
      { title: 'Avchitgad', status: 'Untouched Beauty' },
    ],
  };

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  getCategoryTitle(): string {
    const cat = this.categoryList.find(c => c.key === this.selectedCategory);
    return cat ? cat.label : '';
  }
}
