import { searchPersons, nextId, fullName } from '@/shared/persons'

const book = [
  { id: 1, middleName: 'Иванов', name: 'Иван', lastName: 'Петрович', phone: '79161234567' },
  { id: 2, middleName: 'Смирнова', name: 'Анна', lastName: '', phone: '79035550101' }
]

describe('persons helpers', () => {
  it('builds the full name', () => {
    expect(fullName(book[0])).toBe('Иванов Иван Петрович')
  })
  it('finds by first name', () => {
    expect(searchPersons(book, 'анна')).toEqual([book[1]])
  })
  it('finds by phone digits typed with a mask', () => {
    expect(searchPersons(book, '+7(903)555')).toEqual([book[1]])
  })
  it('returns everyone for an empty query', () => {
    expect(searchPersons(book, '  ')).toBe(book)
  })
  it('gives the next id after the highest one', () => {
    expect(nextId([{ id: 1 }, { id: 5 }])).toBe(6)
  })
})
