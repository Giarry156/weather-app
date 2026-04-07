export class Cache<T> {
  private store = new Map<string, { data: T; timestamp: number }>();
  private ttl: number;

  constructor(ttlMinutes: number) {
    this.ttl = ttlMinutes * 60 * 1000;
  }

  get(key: string): T | null {
    const record = this.store.get(key);
    if (!record) return null;
    if (Date.now() - record.timestamp > this.ttl) {
      this.store.delete(key);
      return null;
    }
    return record.data;
  }

  set(key: string, data: T): void {
    this.store.set(key, { data, timestamp: Date.now() });
  }
}
