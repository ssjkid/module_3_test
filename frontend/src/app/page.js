'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          환영합니다!
        </h2>
        <p className="text-gray-600">
          방화벽 로그 모니터링 시스템에 오신 것을 환영합니다. 실시간 로그 분석 및 모니터링을 시작하세요.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Dashboard Card */}
        <Link href="/dashboard" className="card hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">대시보드</h3>
          </div>
          <p className="text-gray-600 text-sm">
            시스템 전체 현황과 주요 통계를 한눈에 확인하세요.
          </p>
        </Link>

        {/* Logs Card */}
        <Link href="/logs" className="card hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📋</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">로그 관리</h3>
          </div>
          <p className="text-gray-600 text-sm">
            방화벽 로그를 조회하고 필터링하여 분석하세요.
          </p>
        </Link>

        {/* Settings Card */}
        <Link href="/settings" className="card hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">⚙️</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">시스템 설정</h3>
          </div>
          <p className="text-gray-600 text-sm">
            알림 규칙과 시스템 설정을 관리하세요.
          </p>
        </Link>
      </div>

      {/* System Status */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">시스템 상태</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-600">0</div>
            <div className="text-sm text-gray-600 mt-1">전체 로그</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-danger-600">0</div>
            <div className="text-sm text-gray-600 mt-1">차단된 요청</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-warning-600">0</div>
            <div className="text-sm text-gray-600 mt-1">경고</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-success-600">정상</div>
            <div className="text-sm text-gray-600 mt-1">시스템 상태</div>
          </div>
        </div>
      </div>
    </div>
  );
}
