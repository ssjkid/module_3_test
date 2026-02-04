import {
  formatDate,
  timeAgo,
  classNames,
  formatNumber,
  formatBytes,
  isValidIP,
  truncate,
  deepClone,
  debounce,
  sleep,
} from '@/lib/utils'

describe('Utils Library', () => {
  describe('formatDate', () => {
    it('should format date with full format by default', () => {
      const date = new Date('2024-01-15T10:30:45')
      const result = formatDate(date)
      expect(result).toMatch(/2024-01-15 \d{2}:\d{2}:\d{2}/)
    })

    it('should format date with date only format', () => {
      const date = new Date('2024-01-15T10:30:45')
      const result = formatDate(date, 'date')
      expect(result).toBe('2024-01-15')
    })

    it('should format date with time only format', () => {
      const date = new Date('2024-01-15T10:30:45')
      const result = formatDate(date, 'time')
      expect(result).toMatch(/\d{2}:\d{2}:\d{2}/)
    })

    it('should format date with short format', () => {
      const date = new Date('2024-01-15T10:30:45')
      const result = formatDate(date, 'short')
      expect(result).toMatch(/01\/15 \d{2}:\d{2}/)
    })

    it('should return "-" for null date', () => {
      expect(formatDate(null)).toBe('-')
    })

    it('should return "-" for invalid date', () => {
      expect(formatDate('invalid-date')).toBe('-')
    })
  })

  describe('timeAgo', () => {
    beforeAll(() => {
      jest.useFakeTimers()
      jest.setSystemTime(new Date('2024-01-15T12:00:00'))
    })

    afterAll(() => {
      jest.useRealTimers()
    })

    it('should return "방금 전" for very recent time', () => {
      const date = new Date('2024-01-15T11:59:50')
      expect(timeAgo(date)).toBe('방금 전')
    })

    it('should return minutes ago', () => {
      const date = new Date('2024-01-15T11:55:00')
      expect(timeAgo(date)).toBe('5분 전')
    })

    it('should return hours ago', () => {
      const date = new Date('2024-01-15T10:00:00')
      expect(timeAgo(date)).toBe('2시간 전')
    })

    it('should return days ago', () => {
      const date = new Date('2024-01-13T12:00:00')
      expect(timeAgo(date)).toBe('2일 전')
    })

    it('should return "-" for null date', () => {
      expect(timeAgo(null)).toBe('-')
    })

    it('should return "-" for invalid date', () => {
      expect(timeAgo('invalid')).toBe('-')
    })
  })

  describe('classNames', () => {
    it('should combine multiple class names', () => {
      expect(classNames('class1', 'class2', 'class3')).toBe('class1 class2 class3')
    })

    it('should filter out falsy values', () => {
      expect(classNames('class1', null, 'class2', undefined, 'class3', false)).toBe('class1 class2 class3')
    })

    it('should return empty string for no valid classes', () => {
      expect(classNames(null, undefined, false)).toBe('')
    })
  })

  describe('formatNumber', () => {
    it('should format number with thousand separators', () => {
      expect(formatNumber(1000)).toBe('1,000')
      expect(formatNumber(1000000)).toBe('1,000,000')
      expect(formatNumber(123456789)).toBe('123,456,789')
    })

    it('should return "0" for null or undefined', () => {
      expect(formatNumber(null)).toBe('0')
      expect(formatNumber(undefined)).toBe('0')
    })

    it('should format small numbers correctly', () => {
      expect(formatNumber(100)).toBe('100')
      expect(formatNumber(10)).toBe('10')
    })
  })

  describe('formatBytes', () => {
    it('should format bytes correctly', () => {
      expect(formatBytes(0)).toBe('0 Bytes')
      expect(formatBytes(1024)).toBe('1 KB')
      expect(formatBytes(1024 * 1024)).toBe('1 MB')
      expect(formatBytes(1024 * 1024 * 1024)).toBe('1 GB')
    })

    it('should format with custom decimals', () => {
      expect(formatBytes(1536, 0)).toBe('2 KB')
      expect(formatBytes(1536, 1)).toBe('1.5 KB')
      expect(formatBytes(1536, 2)).toBe('1.5 KB')
    })

    it('should handle large numbers', () => {
      expect(formatBytes(1024 * 1024 * 1024 * 1024)).toBe('1 TB')
    })
  })

  describe('isValidIP', () => {
    it('should validate correct IPv4 addresses', () => {
      expect(isValidIP('192.168.1.1')).toBe(true)
      expect(isValidIP('10.0.0.0')).toBe(true)
      expect(isValidIP('255.255.255.255')).toBe(true)
      expect(isValidIP('0.0.0.0')).toBe(true)
    })

    it('should reject invalid IPv4 addresses', () => {
      expect(isValidIP('256.1.1.1')).toBe(false)
      expect(isValidIP('192.168.1')).toBe(false)
      expect(isValidIP('192.168.1.1.1')).toBe(false)
      expect(isValidIP('abc.def.ghi.jkl')).toBe(false)
    })

    it('should validate correct IPv6 addresses', () => {
      expect(isValidIP('2001:0db8:85a3:0000:0000:8a2e:0370:7334')).toBe(true)
    })

    it('should return false for null or empty string', () => {
      expect(isValidIP(null)).toBe(false)
      expect(isValidIP('')).toBe(false)
    })
  })

  describe('truncate', () => {
    it('should truncate long strings', () => {
      expect(truncate('This is a very long string', 10)).toBe('This is a ...')
    })

    it('should not truncate short strings', () => {
      expect(truncate('Short', 10)).toBe('Short')
    })

    it('should use default max length of 50', () => {
      const longString = 'a'.repeat(100)
      const result = truncate(longString)
      expect(result.length).toBe(53) // 50 + '...'
    })

    it('should return empty string for null or undefined', () => {
      expect(truncate(null)).toBe('')
      expect(truncate(undefined)).toBe('')
    })
  })

  describe('deepClone', () => {
    it('should deep clone an object', () => {
      const obj = { a: 1, b: { c: 2 } }
      const cloned = deepClone(obj)

      expect(cloned).toEqual(obj)
      expect(cloned).not.toBe(obj)
      expect(cloned.b).not.toBe(obj.b)
    })

    it('should clone arrays', () => {
      const arr = [1, 2, [3, 4]]
      const cloned = deepClone(arr)

      expect(cloned).toEqual(arr)
      expect(cloned).not.toBe(arr)
      expect(cloned[2]).not.toBe(arr[2])
    })
  })

  describe('debounce', () => {
    beforeEach(() => {
      jest.useFakeTimers()
    })

    afterEach(() => {
      jest.useRealTimers()
    })

    it('should debounce function calls', () => {
      const mockFn = jest.fn()
      const debouncedFn = debounce(mockFn, 1000)

      debouncedFn()
      debouncedFn()
      debouncedFn()

      expect(mockFn).not.toHaveBeenCalled()

      jest.advanceTimersByTime(1000)

      expect(mockFn).toHaveBeenCalledTimes(1)
    })

    it('should pass arguments to debounced function', () => {
      const mockFn = jest.fn()
      const debouncedFn = debounce(mockFn, 1000)

      debouncedFn('arg1', 'arg2')

      jest.advanceTimersByTime(1000)

      expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2')
    })
  })

  describe('sleep', () => {
    beforeEach(() => {
      jest.useFakeTimers()
    })

    afterEach(() => {
      jest.useRealTimers()
    })

    it('should delay execution', async () => {
      const mockFn = jest.fn()

      sleep(1000).then(mockFn)

      expect(mockFn).not.toHaveBeenCalled()

      jest.advanceTimersByTime(1000)
      await Promise.resolve()

      expect(mockFn).toHaveBeenCalled()
    })
  })
})
