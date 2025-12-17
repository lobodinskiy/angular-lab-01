import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

import { ItemCard } from '../item-card/item-card';
import { Item } from '../shared/models/item.model';
import { DataService } from '../shared/services/data.service';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [ItemCard, NgFor, FormsModule],
  templateUrl: './items-list.html',
  styleUrl: './items-list.css',
})
export class ItemsList implements OnInit, OnDestroy {

  items: Item[] = [];
  searchText = '';

  private sub!: Subscription;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.sub = this.dataService.items$.subscribe(items => {
      this.items = items;
    });
  }

  onSearchChange() {
    this.dataService.filterItems(this.searchText);
  }

  onItemSelected(item: Item) {
    console.log('Selected item:', item);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
