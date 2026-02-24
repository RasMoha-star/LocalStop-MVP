import { useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient'

function VendorList() {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch all vendors from Supabase
  const fetchVendors = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('vendors')      // Make sure this is your table name
      .select('*')
      .order('name', { ascending: true }) // Optional: sort alphabetically

    if (error) {
      setError(error.message)
      setVendors([])
    } else {
      setVendors(data)
      setError('')
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchVendors()
  }, [])

  if (loading) return <p>Loading vendors...</p>
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h2>Vendor List</h2>
      {vendors.length === 0 ? (
        <p>No vendors found. Upload some CSVs first!</p>
      ) : (
        <ul>
          {vendors.map((vendor) => (
            <li key={vendor.id}>
              <strong>{vendor.name}</strong> — {vendor.location} — {vendor.phone}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default VendorList