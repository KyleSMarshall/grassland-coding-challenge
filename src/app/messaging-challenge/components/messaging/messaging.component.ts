import { Component } from '@angular/core';
import { MessagingService } from '../../services/messaging.service';
import { Observable } from 'rxjs';
import { TextMessage } from '../../models/text-message';
import { ImageMessage } from '../../models/image-message';

@Component({
  selector: 'app-messaging',
  templateUrl: './messaging.component.html',
  styleUrls: ['./messaging.component.scss']
})
export class MessagingComponent {
  messages$: Observable<(TextMessage | ImageMessage)[]>;

  constructor(private messagingService: MessagingService) {
    this.messages$ = this.messagingService.messages$;
  }
}
