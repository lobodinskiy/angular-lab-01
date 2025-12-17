import { Component } from '@angular/core';
import { NgFor, AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, combineLatest, map } from 'rxjs';

import { Item } from '../shared/models/item.model';
import { DataService } from '../shared/services/data.service';
import { ItemCard } from '../item-card/item-card';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [ItemCard, NgFor, AsyncPipe, FormsModule],
  templateUrl: './items-list.html',
  styleUrl: './items-list.css',
})
export class ItemsList {
  searchText = '';
  private search$ = new BehaviorSubject<string>('');

  items$;
  filteredItems$;

  constructor(private dataService: DataService) {
    this.items$ = this.dataService.getItems();

    this.filteredItems$ = combineLatest([this.items$, this.search$]).pipe(
      map(([items, query]) => {
        const q = query.toLowerCase().trim();
        if (!q) return items;
        return items.filter(item => item.title.toLowerCase().includes(q));
      })
    );
  }

  onSearchChange(value: string) {
    this.search$.next(value);
  }

  onItemSelected(item: Item) {
    console.log('Selected item:', item);
  }
}
