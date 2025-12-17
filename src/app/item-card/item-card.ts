import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Item } from '../shared/models/item.model';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [NgIf, NgClass, RouterLink],
  templateUrl: './item-card.html',
  styleUrl: './item-card.css',
})
export class ItemCard {
  @Input() item!: Item;

  @Output() selectItem = new EventEmitter<Item>();

  onSelect() {
    this.selectItem.emit(this.item);
  }
}
