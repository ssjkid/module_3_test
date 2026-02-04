import api, { API_BASE_URL } from '@/lib/api'

// Mock fetch globally
global.fetch = jest.fn()

describe('API Library', () => {
  beforeEach(() => {
    fetch.mockClear()
  })

  describe('GET requests', () => {
    it('should make successful GET request', async () => {
      const mockData = { message: 'Success' }
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      })

      const result = await api.get('/test-endpoint')

      expect(fetch).toHaveBeenCalledWith(
        `${API_BASE_URL}/test-endpoint`,
        expect.objectContaining({
          method: 'GET',
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
          }),
        })
      )
      expect(result).toEqual(mockData)
    })

    it('should handle GET request errors', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        json: async () => ({ message: 'Not found' }),
      })

      await expect(api.get('/not-found')).rejects.toThrow('Not found')
    })
  })

  describe('POST requests', () => {
    it('should make successful POST request', async () => {
      const mockData = { id: 1, name: 'Test' }
      const postData = { name: 'Test' }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      })

      const result = await api.post('/test-endpoint', postData)

      expect(fetch).toHaveBeenCalledWith(
        `${API_BASE_URL}/test-endpoint`,
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(postData),
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
          }),
        })
      )
      expect(result).toEqual(mockData)
    })

    it('should handle POST request errors', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        json: async () => ({ detail: 'Bad request' }),
      })

      await expect(api.post('/test-endpoint', {})).rejects.toThrow('Bad request')
    })
  })

  describe('PUT requests', () => {
    it('should make successful PUT request', async () => {
      const mockData = { id: 1, name: 'Updated' }
      const putData = { name: 'Updated' }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      })

      const result = await api.put('/test-endpoint/1', putData)

      expect(fetch).toHaveBeenCalledWith(
        `${API_BASE_URL}/test-endpoint/1`,
        expect.objectContaining({
          method: 'PUT',
          body: JSON.stringify(putData),
        })
      )
      expect(result).toEqual(mockData)
    })
  })

  describe('DELETE requests', () => {
    it('should make successful DELETE request', async () => {
      const mockData = { message: 'Deleted' }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      })

      const result = await api.delete('/test-endpoint/1')

      expect(fetch).toHaveBeenCalledWith(
        `${API_BASE_URL}/test-endpoint/1`,
        expect.objectContaining({
          method: 'DELETE',
        })
      )
      expect(result).toEqual(mockData)
    })
  })

  describe('Health check', () => {
    it('should call health check endpoint', async () => {
      const mockData = { status: 'healthy' }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      })

      const result = await api.healthCheck()

      expect(fetch).toHaveBeenCalledWith(
        `${API_BASE_URL}/api/v1/health`,
        expect.objectContaining({
          method: 'GET',
        })
      )
      expect(result).toEqual(mockData)
    })
  })

  describe('Error handling', () => {
    it('should handle network errors', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'))

      await expect(api.get('/test-endpoint')).rejects.toThrow('Network error')
    })

    it('should handle response without json body', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => {
          throw new Error('No JSON')
        },
      })

      await expect(api.get('/test-endpoint')).rejects.toThrow('HTTP error! status: 500')
    })
  })

  describe('Custom headers', () => {
    it('should allow custom headers', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({}),
      })

      await api.get('/test-endpoint', {
        headers: {
          'Content-Type': 'application/json',
          'X-Custom-Header': 'custom-value',
        },
      })

      const calls = fetch.mock.calls[0]
      expect(calls[0]).toBe(`${API_BASE_URL}/test-endpoint`)
      expect(calls[1].headers['X-Custom-Header']).toBe('custom-value')
      expect(calls[1].headers['Content-Type']).toBe('application/json')
    })
  })
})
