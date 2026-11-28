import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Spine from '../decks/logical-flow/components/Spine.vue'

test('Spine', () => {
  const whole = mount(Spine, { props: { arrows: 'mosaic', alt: 'The spine' } })

  expect(whole.attributes('aria-label')).toBe('The spine')
  expect(whole.findAll('text').map(label => label.text())).toEqual([
    'Organization', 'Enumeration', 'Expectation', 'Exception', 'Acception', 'Acceptation', 'Affirmation'
  ])
  expect(whole.findAll('.spine-arrow')).toHaveLength(16)

  // All lit, so there's no grey spine under it
  expect(whole.find('.spine-base').exists()).toBe(false)
  expect(whole.findAll('circle.lit')).toHaveLength(7)
  expect(whole.find('style').text()).toContain('@keyframes')

  const some = mount(Spine, {
    props: { arrows: 'growth', lit: [2, 3, 4], names: { 3: 'Issues' }, becomes: { 2: 'Goals' } }
  })

  expect(some.find('.spine-base').exists()).toBe(true)
  expect(some.findAll('circle.lit')).toHaveLength(3)
  expect(some.findAll('text').map(label => label.text())).toEqual([
    'Organization', 'Enumeration', 'Expectation', 'Goals', 'Issues', 'Acception', 'Acceptation', 'Affirmation'
  ])
  expect(some.find('text.leaving').text()).toBe('Expectation')
  expect(some.find('text.coming').text()).toBe('Goals')

  // No arrows, just the spine
  expect(mount(Spine).findAll('.spine-arrow')).toHaveLength(0)
})
