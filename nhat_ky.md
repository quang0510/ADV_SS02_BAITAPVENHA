# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `5a22a33` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ cài đặt `filterByStatus` trong `src/filters.js`, giữ nguyên `todayLocal`, `overdue` và exports. 3 test phần A và 4 test cũ đều qua. Đã thử `node -e`: `' Done '` trả `['T3']`, không truyền trả mảng mới 6 việc (`!== tasks`), `null`/số trả đủ 6 việc, dữ liệu bẩn `done: 'false'`, `done: 1`, thiếu `done` đều tính là chưa xong. |
| 2 | B | `fc1768d` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ sửa `src/report.js`, lấy ngày theo giờ máy (`getFullYear`/`getMonth`/`getDate`) thay vì `toISOString`. 2 test phần B, 3 test phần A và 4 test cũ qua. Thử `node -e`: lúc 00:30 ngày 08/12 ra `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }`, ngày 01/12 ra `{}`, tên thừa dấu cách và `done: 'false'`/`1` xử lý đúng, `now` không hợp lệ đều ném `Thời điểm không hợp lệ`. |
| 3 | C | `1b08712` | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ cài đặt `renameTask` trong `src/tasks.js`, giữ nguyên `tasks`, `markDone` và exports. 3 test phần C cùng toàn bộ test phần A, B và test cũ qua. Thử `node -e`: cắt khoảng trắng tiêu đề mới, 60 ký tự hợp lệ, 61 ký tự ném `Tiêu đề tối đa 60 ký tự`, `'   '`/`null`/`123` ném `Tiêu đề phải là chuỗi khác rỗng`, `'T9'` ném `Không có việc T9`, mảng gốc không đổi. |
| - | D | `07e8eec` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết `renderTabs` trong `src/tabs.js`, dùng dấu chấm giữa ` · ` và ngoặc vuông cho thẻ đang chọn, chỉ tính `done === true` là đã xong. Cả 14/14 test đều qua; đã thử `node -e` với `'ACTIVE'`, `'  Done '`, `null`, không truyền và dữ liệu bẩn `done: 'false'`/`1` đều đúng. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Chỉ sửa tệp `src/filters.js` để cài đặt hàm `filterByStatus(tasks, status)`, không sửa tệp khác và không cài thêm gói nào.
Quy tắc:
- Một việc đã xong khi và chỉ khi `t.done === true`; mọi giá trị khác (`false`, chuỗi `'false'`, số `1`, thiếu trường `done`) đều coi là chưa xong.
- Chuẩn hóa `status`: nếu là chuỗi thì bỏ khoảng trắng hai đầu và chuyển chữ thường (`' Done '` như `'done'`).
- `'done'` trả các việc đã xong, `'active'` trả các việc chưa xong, `'all'` hoặc mọi giá trị khác (không truyền, `null`, số, chuỗi lạ) trả mọi việc mà không báo lỗi.
- Luôn trả về một mảng mới, giữ nguyên thứ tự và không làm thay đổi danh sách hay từng việc truyền vào.

### Lượt 2

Chỉ sửa tệp `src/report.js` để cài đặt hàm `countOverdueByAssignee(tasks, now)`, không sửa tệp khác và không cài thêm gói nào.
Quy tắc:
- Nếu `now` không phải đối tượng `Date` hợp lệ (`!(now instanceof Date) || Number.isNaN(now.getTime())`), ném `Error('Thời điểm không hợp lệ')`.
- Xác định ngày hôm nay dạng `YYYY-MM-DD` theo giờ máy từ `now` (dùng `getFullYear`, `getMonth`, `getDate`, không dùng UTC) để chạy đúng ở mọi múi giờ.
- Việc quá hạn là việc chưa xong (`done !== true`) và có `due` dạng chuỗi `YYYY-MM-DD` khác rỗng và nhỏ hơn ngày của `now` (đúng ngày hôm nay chưa quá hạn; `due` là `null`, chuỗi rỗng hoặc thiếu trường thì bỏ qua).
- Tên người phụ trách bỏ khoảng trắng hai đầu; nếu rỗng, `null` hoặc thiếu trường `assignee` thì ghi `'Chưa giao'`.
- Trả về đối tượng chỉ gồm người có ít nhất 1 việc quá hạn (không ai thì trả `{}`), không làm thay đổi mảng hay từng việc đầu vào.

### Lượt 3

Chỉ sửa tệp `src/tasks.js` để cài đặt hàm `renameTask(list, id, newTitle)`, giữ nguyên `tasks`, `markDone` và exports, không sửa tệp khác và không cài thêm gói nào.
Quy tắc:
- Nếu `newTitle` không phải chuỗi hoặc rỗng sau khi bỏ khoảng trắng hai đầu: ném `Error('Tiêu đề phải là chuỗi khác rỗng')`.
- Nếu `newTitle` sau khi bỏ khoảng trắng hai đầu dài hơn 60 ký tự: ném `Error('Tiêu đề tối đa 60 ký tự')`.
- Nếu trong `list` không có việc nào có `t.id === id`: ném `Error(\`Không có việc \${id}\`)`.
- Trả về một mảng mới, trong đó việc có mã `id` mang tiêu đề mới đã bỏ khoảng trắng hai đầu, các trường khác và các việc khác giữ nguyên; tuyệt đối không làm thay đổi mảng hay đối tượng gốc.
