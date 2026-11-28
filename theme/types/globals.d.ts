// What Slidev gives every template
declare module 'vue' {
  interface ComponentCustomProperties {
    $page: number
    $slidev: { configs: { title: string } }
  }
}

export {}
