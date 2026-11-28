// An item is [in, out?]: when it gets to a Bucket and when it leaves
export type Item = [number, number?]

// Each count a Bucket shows, as [count, from, until]. The first `initial` items are what it starts with.
export function counts(items: Item[], initial: number, at: number): [number, number, number | undefined][] {
  const changes = new Map<number, number>()
  const change = (time: number, by: number) => changes.set(time, (changes.get(time) ?? 0) + by)

  items.forEach(([arrives, leaves], index) => {
    if (index >= initial) change(arrives, 1)
    if (leaves !== undefined) change(leaves, -1)
  })

  const times = [...changes.keys()].sort((a, b) => a - b)
  let count = initial

  return [at, ...times].map((from, index) => {
    count += index ? changes.get(from)! : 0
    return [count, from, times[index]]
  })
}
