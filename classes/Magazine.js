import { Book } from "./Book.js";

export class Magazine extends Book {
  constructor(title, author, year, month) {
    super(title, author, year);
    this.month = month;
  }

  getInfo() {
    return `${this.title} — ${this.author} (${this.month} ${this.year})`;
  }
}
