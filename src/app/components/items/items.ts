import { Component, OnInit } from '@angular/core';
import { Item } from '../../models/item';
import { ItemComponent } from "../item/item";


@Component({
  selector: 'app-items',
  imports: [ItemComponent],
  templateUrl: './items.html',
  styleUrl: './items.css',
})
export class Items implements OnInit {

  items: Item[] = [];

  ngOnInit(): void{
    this.items = [
      {
      id: 0,
      title: 'manzana',
      price: 10.5,
      quantity: 4,
      completed: false
    },
    {
      id: 1,
      title: 'Naranja',
      price: 8.5,
      quantity: 2,
      completed: true
    },

    {
      id: 2,
      title: 'Melón',
      price: 7.5,
      quantity: 3,
      completed: true
    }

  ];
  }

  deleteItem(item: Item){
    this.items = this.items.filter(x => x.id !== item.id);
  }

}
