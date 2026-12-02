import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[ErrorBoundary caught error]:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-maysar-cream text-maysar-deep font-sans" dir="rtl">
          <div className="max-w-md w-full bg-maysar-sand p-7 rounded-3xl shadow-sm border border-maysar-deep/15 text-center">
            <h2 className="text-lg font-semibold text-maysar-green font-display mb-2">عذراً، حدث خطأ أثناء عرض الصفحة</h2>
            <p className="text-xs text-maysar-deep/80 mb-5 leading-relaxed">
              {this.state.error?.message || 'خطأ غير متوقع في واجهة المستخدم.'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-maysar-green hover:bg-maysar-deep text-maysar-cream text-xs font-bold rounded-xl transition cursor-pointer"
            >
              إعادة تحميل الصفحة
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
