import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Item } from '../shared/models/item.model';
import { TruncatePipe } from '../shared/pipes/truncate.pipe';
import { HoverHighlightDirective } from '../shared/directives/hover-highlight.directive';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [NgIf, NgClass, RouterLink, TruncatePipe, HoverHighlightDirective],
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