/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const normalized = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const selected = normalized === 'active' || normalized === 'done' ? normalized : 'all';

  const total = tasks.length;
  const doneCount = tasks.filter(t => t.done === true).length;
  const activeCount = total - doneCount;

  const tabs = [
    { key: 'all', label: `Tất cả (${total})` },
    { key: 'active', label: `Đang làm (${activeCount})` },
    { key: 'done', label: `Đã xong (${doneCount})` },
  ];

  return tabs
    .map(tab => (tab.key === selected ? `[${tab.label}]` : tab.label))
    .join(' · ');
}
module.exports = { renderTabs };
