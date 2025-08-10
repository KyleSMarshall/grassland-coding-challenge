import { Component, Inject, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { Fruit } from 'src/app/fruit-challenge/models/fruit';

interface DialogData {
  fruit: Fruit;
  imageUrl: string;
}

@Component({
  selector: 'app-fruit-detail-modal',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  templateUrl: './fruit-detail-modal.component.html',
  styleUrls: ['./fruit-detail-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class FruitDetailModalComponent {
  fruit: Fruit;

  constructor(
    public dialogRef: MatDialogRef<FruitDetailModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {
    this.fruit = data.fruit;
  }

  close(): void {
    this.dialogRef.close();
  }
}
