# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `5a22a33` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ cài đặt `filterByStatus` trong `src/filters.js`, giữ nguyên `todayLocal`, `overdue` và exports. 3 test phần A và 4 test cũ đều qua. Đã thử `node -e`: `' Done '` trả `['T3']`, không truyền trả mảng mới 6 việc (`!== tasks`), `null`/số trả đủ 6 việc, dữ liệu bẩn `done: 'false'`, `done: 1`, thiếu `done` đều tính là chưa xong. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Chỉ sửa tệp `src/filters.js` để cài đặt hàm `filterByStatus(tasks, status)`, không sửa tệp khác và không cài thêm gói nào.
Quy tắc:
- Một việc đã xong khi và chỉ khi `t.done === true`; mọi giá trị khác (`false`, chuỗi `'false'`, số `1`, thiếu trường `done`) đều coi là chưa xong.
- Chuẩn hóa `status`: nếu là chuỗi thì bỏ khoảng trắng hai đầu và chuyển chữ thường (`' Done '` như `'done'`).
- `'done'` trả các việc đã xong, `'active'` trả các việc chưa xong, `'all'` hoặc mọi giá trị khác (không truyền, `null`, số, chuỗi lạ) trả mọi việc mà không báo lỗi.
- Luôn trả về một mảng mới, giữ nguyên thứ tự và không làm thay đổi danh sách hay từng việc truyền vào.
