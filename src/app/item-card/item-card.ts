import { Component, Input } from '@angular/core';
import { Item } from '../shared/models/item.model';
import { NgIf, NgClass } from '@angular/common';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [NgIf, NgClass],
  templateUrl: './item-card.html',
  styleUrl: './item-card.css',
})
export class ItemCard {
  @Input() item!: Item;
}
