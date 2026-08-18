const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

async function handleResponse(response) {
  if (response.ok) return response.json()

  let detail = 'Something went wrong talking to the AI Learning Mentor backend.'
  try {
    const data = await response.json()
    if (data?.detail) detail = data.detail
  } catch {
    // ignore — fall back to default message
  }
  throw new ApiError(detail, response.status)
}

async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, options)
  } catch {
    throw new ApiError(
      'Unable to reach the backend. Make sure the FastAPI server is running.',
    )
  }
  return handleResponse(response)
}

export async function uploadDocument(file, { onProgress } = {}) {
  const formData = new FormData()
  formData.append('file', file)

  // Use XHR so we can report upload progress; fetch has no progress events.
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `${API_BASE_URL}/api/documents/upload`)

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100))
      }
    }

    xhr.onload = () => {
      let data = null
      try {
        data = JSON.parse(xhr.responseText)
      } catch {
        // ignore
      }
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(data)
      } else {
        reject(new ApiError(data?.detail || 'Failed to upload document.', xhr.status))
      }
    }

    xhr.onerror = () => {
      reject(new ApiError('Unable to reach the backend. Make sure the FastAPI server is running.'))
    }

    xhr.send(formData)
  })
}

export function getDocuments() {
  return request('/api/documents')
}

export function deleteDocument(id) {
  return request(`/api/documents/${id}`, { method: 'DELETE' })
}

export function askQuestion(payload) {
  return request('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function getHealth() {
  return request('/api/health')
}
