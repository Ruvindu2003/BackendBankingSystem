export class ChatMessage {
  sender: 'client' | 'advisor';
  text: string;
  time: Date;
}
