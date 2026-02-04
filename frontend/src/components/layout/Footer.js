export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div>
            <p>&copy; 2024 방화벽 로그 모니터링 시스템. All rights reserved.</p>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-primary-600 transition-colors">
              문서
            </a>
            <a href="#" className="hover:text-primary-600 transition-colors">
              지원
            </a>
            <a href="#" className="hover:text-primary-600 transition-colors">
              설정
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
