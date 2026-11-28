import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Chain from '../decks/logical-flow/components/Chain.vue'

test('Chain', () => {
  const chain = mount(Chain, { props: { links: [['Issue', 'Something wrong.'], ['Solution', 'Resolving.']] } })

  expect(chain.findAll('.chain-term').map(term => term.text())).toEqual(['Issue', 'Solution'])
  expect(chain.findAll('.chain-meaning').map(meaning => meaning.text())).toEqual(['Something wrong.', 'Resolving.'])

  // An arrow between each pair, none before the first
  expect(chain.findAll('.chain-arrow').map(arrow => arrow.text())).toEqual(['→'])
})
