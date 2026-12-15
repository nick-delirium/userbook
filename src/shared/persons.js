// Helpers for the phone book: search across the full name and the phone number,
// and ids for new entries.

export const normalizePhone = value => String(value).replace(/\D/g, '')

export const fullName = person => [person.middleName, person.name, person.lastName].join(' ')

export function searchPersons (persons, query) {
  const q = query.trim().toLowerCase()
  if (!q) return persons
  const digits = normalizePhone(q)
  return persons.filter(person => {
    if (fullName(person).toLowerCase().indexOf(q) > 0) return true
    return digits.length > 0 && normalizePhone(person.phone).includes(digits)
  })
}

// Replaces `state.persons.length + 1` in the store, which repeats ids after a delete.
export function nextId (persons) {
  return Math.max(...persons.map(person => person.id)) + 1
}
