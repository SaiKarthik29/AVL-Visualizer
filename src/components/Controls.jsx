import { useState } from "react"

export default function Controls({ onInsert, onDelete, onSearch, onClear }) {

  const [value, setValue] = useState("")

  const handleInsert = () => {
    if (!value) return
    onInsert(Number(value))
    setValue("")
  }

  const handleDelete = () => {
    if (!value) return
    onDelete(Number(value))
    setValue("")
  }

  const handleSearch = () => {
    if (!value) return
    onSearch(Number(value))
  }

  return (

    <div className="flex justify-center gap-3 mt-6">

      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter value"
        className="px-4 py-2 rounded-md"
      />

      <button
        onClick={handleInsert}
        className="bg-blue-500 text-white px-4 py-2 rounded-md"
      >
        Insert
      </button>

      <button
        onClick={handleDelete}
        className="bg-red-500 text-white px-4 py-2 rounded-md"
      >
        Delete
      </button>

      <button
        onClick={handleSearch}
        className="bg-green-500 text-white px-4 py-2 rounded-md"
      >
        Search
      </button>

      <button
        onClick={onClear}
        className="bg-gray-700 text-white px-4 py-2 rounded-md"
      >
        Clear
      </button>

    </div>

  )
}