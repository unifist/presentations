// A line as parts, each with whether it was *emphasized*
export function emphasized(text: string) {
  return text.split(/(\*[^*]+\*)/).filter(Boolean).map((part): [string, boolean] => {
    const emphasis = /^\*[^*]+\*$/.test(part)

    return [emphasis ? part.slice(1, -1) : part, emphasis]
  })
}
