import { supabase } from './supabaseClient'

// Parse CSV text into array of objects
export const parseCSV = (csvText) => {
  const [headerLine, ...lines] = csvText.split('\n')
  const headers = headerLine.split(',')
  return lines
    .filter(line => line.trim() !== '')
    .map(line => {
      const values = line.split(',')
      const obj = {}
      headers.forEach((header, i) => {
        obj[header.trim()] = values[i].trim()
      })
      return obj
    })
}

// Insert multiple vendors into Supabase
export const insertVendors = async (vendors) => {
  const { data, error } = await supabase
    .from('vendors')  // your table name
    .insert(vendors)
  return { data, error }
}