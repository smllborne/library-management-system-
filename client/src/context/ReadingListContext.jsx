import { useEffect, useReducer } from 'react'
import { ReadingListContext } from './readingListContext.js'

const STORAGE_KEY = 'reading-list'

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      if (state.some((book) => String(book.id) === String(action.book.id))) return state
      return [...state, action.book]
    case 'REMOVE_BOOK':
      return state.filter((book) => String(book.id) !== String(action.bookId))
    case 'CLEAR_LIST':
      return []
    case 'SET_LIST':
      return action.books
    default:
      return state
  }
}

function getStoredReadingList() {
  try {
    const storedList = window.localStorage.getItem(STORAGE_KEY)
    if (!storedList) return []

    const parsedList = JSON.parse(storedList)
    if (Array.isArray(parsedList) && parsedList.every((book) => book && book.id != null)) {
      return parsedList
    }

    console.error('Stored reading list is invalid; starting with an empty list.')
  } catch (error) {
    console.error('Unable to restore the reading list from localStorage.', error)
  }

  return []
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(readingListReducer, undefined, getStoredReadingList)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList))
    } catch (error) {
      console.error('Unable to save the reading list to localStorage.', error)
    }
  }, [readingList])

  const addBook = (book) => dispatch({ type: 'ADD_BOOK', book })
  const removeBook = (bookId) => dispatch({ type: 'REMOVE_BOOK', bookId })
  const clearList = () => dispatch({ type: 'CLEAR_LIST' })
  const replaceList = (books) => dispatch({ type: 'SET_LIST', books })

  return (
    <ReadingListContext.Provider value={{ readingList, addBook, removeBook, clearList, replaceList }}>
      {children}
    </ReadingListContext.Provider>
  )
}

