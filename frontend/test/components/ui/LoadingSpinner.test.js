import { render, screen } from '@testing-library/react'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

describe('LoadingSpinner Component', () => {
  describe('Rendering', () => {
    it('should render loading spinner with default size', () => {
      const { container } = render(<LoadingSpinner />)
      const spinner = container.querySelector('.animate-spin')

      expect(spinner).toBeInTheDocument()
      expect(spinner).toHaveClass('w-8', 'h-8')
    })

    it('should render with small size', () => {
      const { container } = render(<LoadingSpinner size="sm" />)
      const spinner = container.querySelector('.animate-spin')

      expect(spinner).toHaveClass('w-4', 'h-4')
    })

    it('should render with medium size', () => {
      const { container } = render(<LoadingSpinner size="md" />)
      const spinner = container.querySelector('.animate-spin')

      expect(spinner).toHaveClass('w-8', 'h-8')
    })

    it('should render with large size', () => {
      const { container } = render(<LoadingSpinner size="lg" />)
      const spinner = container.querySelector('.animate-spin')

      expect(spinner).toHaveClass('w-12', 'h-12')
    })

    it('should render with extra large size', () => {
      const { container } = render(<LoadingSpinner size="xl" />)
      const spinner = container.querySelector('.animate-spin')

      expect(spinner).toHaveClass('w-16', 'h-16')
    })

    it('should apply custom className', () => {
      const { container } = render(<LoadingSpinner className="custom-class" />)
      const wrapper = container.querySelector('.flex')

      expect(wrapper).toHaveClass('custom-class')
    })
  })

  describe('Styling', () => {
    it('should have correct border styling', () => {
      const { container } = render(<LoadingSpinner />)
      const spinner = container.querySelector('.animate-spin')

      expect(spinner).toHaveClass('border-4', 'border-gray-200', 'border-t-primary-600', 'rounded-full')
    })

    it('should be centered', () => {
      const { container } = render(<LoadingSpinner />)
      const wrapper = container.querySelector('.flex')

      expect(wrapper).toHaveClass('items-center', 'justify-center')
    })
  })
})
