import { render, screen, fireEvent } from '@testing-library/react'
import ErrorMessage from '@/components/ui/ErrorMessage'

describe('ErrorMessage Component', () => {
  describe('Rendering', () => {
    it('should render error message', () => {
      render(<ErrorMessage message="테스트 오류 메시지" />)

      expect(screen.getByText('오류 발생')).toBeInTheDocument()
      expect(screen.getByText('테스트 오류 메시지')).toBeInTheDocument()
    })

    it('should render without retry button when onRetry is not provided', () => {
      render(<ErrorMessage message="오류 메시지" />)

      expect(screen.queryByText('다시 시도')).not.toBeInTheDocument()
    })

    it('should render with retry button when onRetry is provided', () => {
      const mockRetry = jest.fn()
      render(<ErrorMessage message="오류 메시지" onRetry={mockRetry} />)

      expect(screen.getByText('다시 시도')).toBeInTheDocument()
    })
  })

  describe('Interactions', () => {
    it('should call onRetry when retry button is clicked', () => {
      const mockRetry = jest.fn()
      render(<ErrorMessage message="오류 메시지" onRetry={mockRetry} />)

      const retryButton = screen.getByText('다시 시도')
      fireEvent.click(retryButton)

      expect(mockRetry).toHaveBeenCalledTimes(1)
    })

    it('should call onRetry multiple times when clicked multiple times', () => {
      const mockRetry = jest.fn()
      render(<ErrorMessage message="오류 메시지" onRetry={mockRetry} />)

      const retryButton = screen.getByText('다시 시도')
      fireEvent.click(retryButton)
      fireEvent.click(retryButton)
      fireEvent.click(retryButton)

      expect(mockRetry).toHaveBeenCalledTimes(3)
    })
  })

  describe('Styling', () => {
    it('should have correct error styling classes', () => {
      const { container } = render(<ErrorMessage message="오류" />)
      const errorContainer = container.querySelector('.bg-danger-50')

      expect(errorContainer).toHaveClass('border', 'border-danger-200', 'rounded-lg', 'p-4')
    })

    it('should render error icon', () => {
      const { container } = render(<ErrorMessage message="오류" />)
      const icon = container.querySelector('svg')

      expect(icon).toBeInTheDocument()
      expect(icon).toHaveClass('w-6', 'h-6', 'text-danger-600')
    })
  })

  describe('Accessibility', () => {
    it('should have proper button attributes when retry is available', () => {
      const mockRetry = jest.fn()
      render(<ErrorMessage message="오류" onRetry={mockRetry} />)

      const retryButton = screen.getByText('다시 시도')
      expect(retryButton.tagName).toBe('BUTTON')
    })
  })
})
