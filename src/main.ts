class User {
    public id: number;
    public name: string;
    public email: string;
    private password: string;
    protected phone: string;
    private age: number;

    public notebooks: NoteBook[] = [];



    constructor(id: number, name: string, email: string, password: string, phone: string, age: number) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;

        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60");
        }
        this.age = age;
    }

    public displayInfo(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Email: ${this.email}`);
        console.log(`Phone: ${this.phone}`);
        console.log(`Age: ${this.age}`);
    }

    public addNotebook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
    }

}

class Admin extends User {

    constructor(id: number, name: string, email: string, password: string, phone: string, age: number) {
        super(id, name, email, password, phone, age);
    }

    public manageNotes(): void {
        console.log("Admin is managing notes...");
    }
}



class Note {
    public id: number;
    public title: string;
    public content: string;
    public userId: User;

    constructor(id: number, title: string, content: string, userId: User) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }

    public preview(): string {
        return this.content.substring(0, 20) + "...";
    }
}



class NoteBook {
    private notes: Note[] = [];

    public addNote(note: Note): void {
        this.notes.push(note);
    }

    public removeNote(noteId: number): void {
        this.notes = this.notes.filter(note => note.id !== noteId);
    }

    public getNotes(): Note[] {
        return this.notes;
    }
}




class Storage<T> {
    private items: T[] = [];

    public addItem(item: T): void {
        this.items.push(item);
    }

    public removeItem(index: number): void {
        this.items.splice(index, 1);
    }

    public getAllItems(): T[] {
        return this.items;
    }
}




const user = new User(1, "Felopater", "felopater@gmail.com", "123", "010", 22);

const note1 = new Note(1, "Title", "This is a long note content", user);

const notebook = new NoteBook();


notebook.addNote(note1);



user.addNotebook(notebook);

const storage = new Storage<User>();


storage.addItem(user);

