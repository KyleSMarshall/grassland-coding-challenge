import {Component, Input} from '@angular/core';
import {Message} from '../../models/message';

@Component({
  selector: 'app-base-message',
  templateUrl: './base-message.component.html',
  styleUrls: ['./base-message.component.scss']
})
export class BaseMessageComponent {
  @Input() message!: Message;
}