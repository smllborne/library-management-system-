import { useState } from 'react'

function SpaceBookingPage() {
  const [space, setSpace] = useState('')
  const [date, setDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setNotice('The booking API is not available yet, so your request was not submitted.')
  }

  return (
    <main className="form-page">
      <section className="form-panel" aria-labelledby="booking-heading">
        <span className="eyebrow">Find a place to read</span>
        <h1 id="booking-heading">Book a library space</h1>
        <form className="app-form" onSubmit={handleSubmit}>
          <label>
            Space
            <select required value={space} onChange={(event) => { setSpace(event.target.value); setNotice('') }}>
              <option value="">Choose a space</option>
              <option value="quiet-study">Quiet study area</option>
              <option value="reading-room">Reading room</option>
              <option value="group-study">Group study room</option>
            </select>
          </label>
          <label>
            Date
            <input type="date" required value={date} onChange={(event) => { setDate(event.target.value); setNotice('') }} />
          </label>
          <div className="time-fields">
            <label>
              Start time
              <input type="time" required value={startTime} onChange={(event) => { setStartTime(event.target.value); setNotice('') }} />
            </label>
            <label>
              End time
              <input type="time" required value={endTime} onChange={(event) => { setEndTime(event.target.value); setNotice('') }} />
            </label>
          </div>
          {notice && <p className="form-notice" role="status">{notice}</p>}
          <button className="detail-cta" type="submit">Submit booking request</button>
        </form>
      </section>
    </main>
  )
}

export default SpaceBookingPage
