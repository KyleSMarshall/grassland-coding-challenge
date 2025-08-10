import {Message} from './message';

export class TextMessage extends Message {

  constructor(
    public readonly from: string,
    public readonly profilePictureUrl: string,
    public readonly content: string,
    readonly type = 'text' as const,
  ) {
    super(from, profilePictureUrl, content, type);
  }

}
