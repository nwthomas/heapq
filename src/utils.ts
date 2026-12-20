import type { Comparator } from "./types";

export function _defaultMinHeapComparator<T>(a: T, b: T): boolean {
    return a < b;
}

// Children of `index` live at `(index << 1) + 1` and `(index << 1) + 2`.
export function _getLeftChildIndex(index: number): number {
    return (index << 1) + 1;
}

export function _getRightChildIndex(index: number): number {
    return (index << 1) + 2;
}

// The parent of any non-root node is `(index - 1) >> 1`.
export function _getParentIndex(index: number): number {
    return (index - 1) >> 1;
}

// Sifts the value at `index` downwards, swapping it with the smallest child
// until the heap property is restored.
export function _siftDown<T>(
    heap: T[],
    index: number,
    cmp: Comparator<T>,
): void {
    const length = heap.length;
    // The sifting value is held aside so children only need one move per level.
    const value = heap[index];

    while (true) {
        const left = _getLeftChildIndex(index);
        if (left >= length) {
            break;
        }

        let smallest = left;
        const right = _getRightChildIndex(index);

        if (right < length && cmp(heap[right]!, heap[left]!)) {
            smallest = right;
        }

        if (!cmp(heap[smallest]!, value!)) {
            break;
        }

        heap[index]! = heap[smallest]!;
        index = smallest;
    }

    heap[index]! = value!;
}

// Sifts the value at `index` upwards until its parent is no longer greater.
export function _siftUp<T>(heap: T[], index: number, cmp: Comparator<T>): void {
    while (index > 0) {
        const parentIndex = _getParentIndex(index);

        if (cmp(heap[parentIndex]!, heap[index]!)) {
            break;
        }

        _swapIndicesInPlace(heap, index, parentIndex);
        index = parentIndex;
    }
}

export function _swapIndicesInPlace<T>(
    heap: T[],
    indexOne: number,
    indexTwo: number,
): void {
    [heap[indexOne]!, heap[indexTwo]!] = [heap[indexTwo]!, heap[indexOne]!];
}
