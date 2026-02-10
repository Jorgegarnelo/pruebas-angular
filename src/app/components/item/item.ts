import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core'; // IMPORTANTE: EventEmitter viene de @angular/core
import { Item } from '../../models/item';
import { UpperCasePipe, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [UpperCasePipe, CurrencyPipe],
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class ItemComponent implements OnInit {

  @Input() item!: Item;


  @Output() deleteItem = new EventEmitter<Item>();

  constructor() {}

  ngOnInit(): void {}


  onDelete(item: Item) {
    this.deleteItem.emit(item);
}
}
