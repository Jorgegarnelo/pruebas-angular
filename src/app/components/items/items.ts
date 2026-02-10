
import { Component, OnInit, inject } from '@angular/core';
import { ItemService } from '../../services/item.service';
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

  private itemService = inject(ItemService);

  ngOnInit(): void{
   this.itemService.getItems().subscribe({
    next: (datos) => {
      this.items = datos;
    },
    error: (err) => {
      console.error('El servidor no esta en funcionamiento', err);
    }
   });
  }

  deleteItem(item: Item){
    this.items = this.items.filter(x => x.id !== item.id);
  }

}
