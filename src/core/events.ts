type Handler<T> = (payload: T) => void;

/** 시스템 사이 연결용 작은 이벤트 버스 */
export class Emitter<E extends Record<string, unknown>> {
  private map = new Map<keyof E, Set<Handler<never>>>();
  on<K extends keyof E>(k: K, h: Handler<E[K]>): () => void {
    if (!this.map.has(k)) this.map.set(k, new Set());
    this.map.get(k)!.add(h as Handler<never>);
    return () => this.map.get(k)?.delete(h as Handler<never>);
  }
  emit<K extends keyof E>(k: K, payload: E[K]): void {
    this.map.get(k)?.forEach((h) => (h as Handler<E[K]>)(payload));
  }
}
