// What Slidev gives every template
declare module 'vue' {
  interface ComponentCustomProperties {
    $page: number
    $frontmatter: { slide?: { label?: string } }
    $slidev: { configs: { title: string } }
  }
}

export {}
