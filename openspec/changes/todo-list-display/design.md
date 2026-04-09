## Context

建立一個極簡的待辦事項清單（Todo List）前端專案。目前專案處於初始階段，尚未有任何程式碼。

## Goals / Non-Goals

**Goals:**
- 提供基礎的 HTML 頁面結構。
- 使用 CSS 定義清單的基本呈現樣式。
- 使用 Vanilla JavaScript 從固定的資料陣列渲染顯示任務清單。

**Non-Goals:**
- 本次不實作新增、刪除或編輯功能。
- 不使用任何前端框架（如 React, Vue）。
- 不實作資料持久化（如 LocalStorage 或後端資料庫）。

## Decisions

- **技術棧**: 僅使用原生 HTML/CSS/JS (Vanilla JS)。
  - *理由*: 為了保持學習專案的簡潔性及直接操作 DOM 的練習。
- **資料儲存**: 使用內建的 JavaScript 陣列。
  - *理由*: 簡化初步的功能實現，專注於「顯示」邏輯。
- **渲染方式**: 使用 `document.createElement` 與 `appendChild`。
  - *理由*: 動態產生 HTML 元素並掛載至頁面上，符合 DOM 操作手冊的基礎練習。

## Risks / Trade-offs

- [Risk] 沒有持久化儲存 → 重新整理頁面後，任何假設性的狀態都會重設。
- [Trade-off] 缺乏輸入欄位 → 無法在介面上新增任務，僅能顯示內建的範例資料。
