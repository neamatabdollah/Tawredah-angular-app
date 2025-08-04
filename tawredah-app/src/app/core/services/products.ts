import { inject, Injectable } from '@angular/core';
import { addDoc, collection, collectionData, deleteDoc, doc, docData, Firestore, Timestamp, updateDoc, writeBatch } from '@angular/fire/firestore';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private _collectionName = "todos"
  private firestore = inject(Firestore);
  // private _batch = writeBatch(this.firestore);

  // Create New Collection
  async createItem(data: any): Promise<void> {
    const itemCollection = collection(this.firestore, this._collectionName);
    await addDoc(itemCollection, data);
  }

  // Create documents by mutlible
  createItems(data: any[]) {
    data.forEach(i => {
      this.createItem(i);
    })
  }

  // Get Product
  getItems(): Observable<any[]> {
    const itemCollection = collection(this.firestore, this._collectionName);
    return collectionData(itemCollection, { idField: "id" }).pipe(
      map((items) =>
        items.map((item) => {
          // Check if the Duedate is an instance of timestamp
          if (item['dueDate'] instanceof Timestamp) {
            return { ...item, dueDate: item['dueDate'].toDate() }
          }
          return item;
        })
      )
    )
  }

  // Get a single product by ID
  getItemById(id: string): Observable<any> {
    const itemDoc = doc(this.firestore, `${this._collectionName}/${id}`);
    return docData(itemDoc, { idField: "id" });
  }

  // Update an product by ID
  async updateItem(id: string, data: any): Promise<void> {
    const itemDoc = doc(this.firestore, `${this._collectionName}/${id}`);
    await updateDoc(itemDoc, data);
  }

  // Delete and product by ID
  async deleteItem(id: string): Promise<void> {
    const itemDoc = doc(this.firestore, `${this._collectionName}/${id}`);
    await deleteDoc(itemDoc);
  }
}
