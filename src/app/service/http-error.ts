import {HttpErrorResponse} from '@angular/common/http';

/** Readable message from a backend error ({statusCode, message, fieldError}). */
export function errorMessage(err: HttpErrorResponse, fallback = 'Đã có lỗi xảy ra, vui lòng thử lại.'): string {
  if (err.status === 0) {
    return 'Không kết nối được tới máy chủ.';
  }
  if (err.status === 401) {
    return 'Vui lòng đăng nhập để tiếp tục.';
  }
  const body = err.error;
  const message: string = (body && body.message) || '';
  if (body && body.fieldError) {
    const first = Object.keys(body.fieldError)[0];
    const detail: string = first ? String(body.fieldError[first] || '') : '';
    // Show the field's own message (not its technical name), without repeating the main one.
    if (detail && detail !== message) {
      return message && !message.includes(detail) ? `${message}: ${detail}` : detail;
    }
  }
  return message || fallback;
}
