import { useState } from 'react'
import { supabase } from '../services/supabaseClient'

// Parse CSV into objects matching vendors table
const parseCSV = (csvText) => {
  const [headerLine, ...lines] = csvText.split('\n')
  const headers = headerLine.split(',')
  return lines
    .filter(line => line.trim() !== '')
    .map(line => {
      const values = line.split(',')
      const obj = {}
      headers.forEach((header, i) => {
        const key = header.trim()
        let value = values[i]?.trim()

        // Convert types
        if (key === 'is_online') value = value?.toLowerCase() === 'true'
        if (key === 'prep_time_avg') value = parseInt(value, 10) || 30
        if (key === 'rating') value = parseFloat(value) || 0.0
        if (key === 'commission_rate') value = parseFloat(value) || 0.12

        obj[key] = value
      })
      return obj
    })
}

// Insert vendors into Supabase
const insertVendors = async (vendors) => {
  const { data, error } = await supabase
    .from('vendors')
    .insert(vendors)
  return { data, error }
}

function FileUploader() {
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')

  const handleFileChange = (e) => setFile(e.target.files[0])

  const handleUpload = async () => {
    if (!file) return setMessage('Select a CSV file first')

    const reader = new FileReader()
    reader.onload = async (e) => {
      const text = e.target.result
      const parsedData = parseCSV(text)

      const { data, error } = await insertVendors(parsedData)
      if (error) return setMessage(`Error: ${error.message}`)

      setMessage(`Uploaded ${data.length} vendors successfully!`)
    }

    reader.readAsText(file)
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h2>Upload Vendors CSV</h2>
      <input type="file" accept=".csv" onChange={handleFileChange} />
      <button onClick={handleUpload} style={{ marginLeft: '1rem' }}>
        Upload
      </button>
      <p>{message}</p>
      <p>
        CSV format: user_id,name,description,location_zone,phone,is_online,prep_time_avg,rating,commission_rate
      </p>
    </div>
  )
}

export default FileUploader