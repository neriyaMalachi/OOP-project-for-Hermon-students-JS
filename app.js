import { Book } from "./classes/Book.js";
import { Magazine } from "./classes/Magazine.js";
import { Library } from "./classes/Library.js";

const myLibrary = new Library();

const book1 = new Book("Harry Potter", "J.K. Rowling", 1997);
const book2 = new Book("Clean Code", "Robert C. Martin", 2008);

const mag1 = new Magazine("National Geographic", "Various", 2024, "June");

myLibrary.addItem(book1);
myLibrary.addItem(book2);
myLibrary.addItem(mag1);

console.log(myLibrary.listItems());
