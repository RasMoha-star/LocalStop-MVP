import { supabase } from './supabaseClient'

// Upload a file to Supabase Storage
export const uploadFile = async (file, path) => {
  const { data, error } = await supabase.storage
    .from('uploads')   // name of your storage bucket
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false
    })

  return { data, error }
}

// Get public URL for a file
export const getFileUrl = (path) => {
  return supabase.storage
    .from('uploads')
    .getPublicUrl(path).data.publicUrl
}