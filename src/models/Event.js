export default class Event {
  constructor({ id, title, description, date, capacity, createdAt = new Date() }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.date = date;
    this.capacity = capacity;
    this.createdAt = createdAt;
  }
}
