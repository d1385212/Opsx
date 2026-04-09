// 預設任務資料陣列
const initialTodos = [
    "學習 JavaScript 基礎",
    "建立 HTML 結構",
    "套用 CSS 樣式",
    "完成顯示清單任務"
];

// 將任務標題轉化為單純的清單項目 (<li>)
function createTodoElement(title) {
    const li = document.createElement('li');
    li.textContent = title;
    return li;
}

// 初始化渲染邏輯
function renderTodos() {
    const todoListContainer = document.getElementById('todo-list');
    
    // 清空現有內容（如果有的話）
    todoListContainer.innerHTML = '';

    // 渲染所有任務
    initialTodos.forEach(title => {
        const todoElement = createTodoElement(title);
        todoListContainer.appendChild(todoElement);
    });
}

// 頁面載入時執行
document.addEventListener('DOMContentLoaded', renderTodos);

console.log("script.js 已載入");
