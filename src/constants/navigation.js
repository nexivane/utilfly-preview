export const navigationList = [
  {
    title: 'Getting started',
    child: [{ title: 'Installation', to: '/documentation/getting-started/installation' }]
  },
  {
    title: 'Array',
    child: [
      { title: 'first()', to: '/documentation/array/first' },
      { title: 'second()', to: '/documentation/array/second', new: true },
      { title: 'last()', to: '/documentation/array/last' },
      { title: 'findById()', to: '/documentation/array/find-by-id' },
      { title: 'findIndexById()', to: '/documentation/array/find-index-by-id' },
      { title: 'filterById()', to: '/documentation/array/filter-by-id' },
      { title: 'compare()', to: '/documentation/array/compare' },
      { title: 'isNotEmpty()', to: '/documentation/array/is-not-empty' },
      { title: 'unique()', to: '/documentation/array/unique', new: true },
      { title: 'clone()', to: '/documentation/array/clone', new: true }
    ]
  },
  {
    title: 'Object',
    child: [
      { title: 'isNotEmpty()', to: '/documentation/object/is-not-empty' },
      { title: 'clone()', to: '/documentation/object/clone', new: true },
      { title: 'compare()', to: '/documentation/object/compare', new: true }
    ]
  },
  {
    title: 'String',
    child: [{ title: 'isNotEmpty()', to: '/documentation/string/is-not-empty' }]
  },
  {
    title: 'Types',
    child: [
      { title: 'isBoolean()', to: '/documentation/types/is-boolean' },
      { title: 'isString()', to: '/documentation/types/is-string' },
      { title: 'isObject()', to: '/documentation/types/is-object' },
      { title: 'isArray()', to: '/documentation/types/is-array' },
      { title: 'isFunction()', to: '/documentation/types/is-function' },
      { title: 'isNumber()', to: '/documentation/types/is-number' }
    ]
  }
]
