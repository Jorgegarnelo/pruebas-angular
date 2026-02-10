import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core'; // IMPORTANTE: EventEmitter viene de @angular/core
import { Item } from '../../models/item';
import { UpperCasePipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [UpperCasePipe, CommonModule],
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class ItemComponent implements OnInit {

  @Input() item!: Item;


  @Output() deleteItem = new EventEmitter<Item>();

  constructor() {}

  ngOnInit(): void {}

  onToggle(item: Item) {
    item.completed = !item.completed;
  }


  onDelete(item: Item) {
    this.deleteItem.emit(item);
}
}
