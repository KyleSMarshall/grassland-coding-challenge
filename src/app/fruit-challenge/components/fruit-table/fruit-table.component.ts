import {Component, OnInit, inject} from '@angular/core';
import {FruitTableViewModel} from './fruit-table-view-model';
import {FormControl} from '@angular/forms';
import {Fruit} from '../../models/fruit';
import {combineLatest, Observable} from 'rxjs';
import {map, startWith, debounceTime, distinctUntilChanged} from 'rxjs/operators'
import {MatDialog} from '@angular/material/dialog';
import { FruitDetailModalComponent } from '../fruit-detail-modal/fruit-detail-modal/fruit-detail-modal.component';

@Component({
  selector: 'app-fruit-table',
  templateUrl: './fruit-table.component.html',
  styleUrls: ['./fruit-table.component.scss'],
  providers: [FruitTableViewModel]
})
export class FruitTableComponent implements OnInit {
  columnsToDisplay = ['id', 'name', 'genus', 'calories', 'carbohydrates', 'sugar'];

  viewModel = inject(FruitTableViewModel);

  filterControl = new FormControl('');
  sortControl = new FormControl('nameAsc');

  dataSource$: Observable<Fruit[]>;
  
  ngOnInit(): void {
    this.dataSource$ = combineLatest([
      this.viewModel.fruitData$,
      this.filterControl.valueChanges.pipe(
        startWith(''),
        debounceTime(300),
        distinctUntilChanged()
      ),
      this.sortControl.valueChanges.pipe(
        startWith(this.sortControl.value),
        debounceTime(300),
        distinctUntilChanged()
      )
    ]).pipe(
      map(([fruits, filterValue, sortValue]) => {
        // Handle text input filtering 
        const filtered = (fruits || []).filter(fruit => {
          const fv = filterValue.trim().toLowerCase();
          return fruit.name.toLowerCase().includes(fv) ||
                 fruit.family.toLowerCase().includes(fv) ||
                 fruit.genus.toLowerCase().includes(fv) ||
                 fruit.order.toString().includes(fv);
        });
        // Handle sorting from dropdown selectors
        const sorted = [...filtered].sort((a, b) => {
          switch (sortValue) {
            case 'nameAsc':
              return a.name.localeCompare(b.name);
            case 'nameDesc':
              return b.name.localeCompare(a.name);
            case 'carbAsc':
              return a.nutritions.carbohydrates - b.nutritions.carbohydrates;
            case 'carbDesc':
              return b.nutritions.carbohydrates - a.nutritions.carbohydrates;
          }
        });

        return sorted;
      })
    );
  }

  isLowCalHighSugar(row: Fruit): boolean {
    return row.nutritions.calories <= 50 && row.nutritions.sugar >= 8;
  }

  isLowCal(row: Fruit): boolean {
    return row.nutritions.calories <= 50;
  }


  dialog = inject(MatDialog);
  // If I have time, go back and add the image service to get freely-licenced fruit image urls
  //fruitImageService = inject(FruitImageService);

  openFruitModal(fruit: Fruit) {
    const imageUrl = '';
    this.dialog.open(FruitDetailModalComponent, {
      width: '600px',
      height: '500px',
      data: { fruit, imageUrl }
    });
  }
}