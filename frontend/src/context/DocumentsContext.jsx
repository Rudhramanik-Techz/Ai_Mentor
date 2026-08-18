import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { deleteDocument, getDocuments, uploadDocument } from '../services/api'

const DocumentsContext = createContext(null)

export function DocumentsProvider({ children }) {
  const [documents, setDocuments] = useState([])
  const [loadingList, setLoadingList] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    try {
      const data = await getDocuments()
      setDocuments(data.documents)
    } catch {
      // Backend may not be running yet — leave the list as-is.
    } finally {
      setLoadingList(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  async function upload(file) {
    setError('')
    setUploading(true)
    setUploadProgress(0)
    try {
      const result = await uploadDocument(file, { onProgress: setUploadProgress })
      setDocuments((prev) => [...prev, result.document])
      return result.document
    } catch (err) {
      setError(err.message || 'Failed to upload document.')
      throw err
    } finally {
      setUploading(false)
      setUploadProgress(0)
    }
  }

  async function remove(id) {
    setError('')
    try {
      await deleteDocument(id)
      setDocuments((prev) => prev.filter((doc) => doc.id !== id))
    } catch (err) {
      setError(err.message || 'Failed to remove document.')
      throw err
    }
  }

  const value = {
    documents,
    hasDocuments: documents.length > 0,
    loadingList,
    uploading,
    uploadProgress,
    error,
    upload,
    remove,
    clearError: () => setError(''),
  }

  return <DocumentsContext.Provider value={value}>{children}</DocumentsContext.Provider>
}

export function useDocuments() {
  const ctx = useContext(DocumentsContext)
  if (!ctx) throw new Error('useDocuments must be used within a DocumentsProvider')
  return ctx
}
