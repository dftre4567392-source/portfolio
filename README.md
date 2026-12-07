# NOVA SHOP
Учебный каталог React + Vite. Node.js 20.19+ или 22.12+.

## Запуск
npm install
npm run dev

Откройте адрес из терминала. npm test — тесты; npm run build — сборка.

## Реализация
src/api.js выполняет GET https://dummyjson.com/products?limit=0, проверяет HTTP-статус, читает JSON, проверяет массив products и фильтрует некорректные записи. src/main.jsx использует useEffect, useState и map для вывода. Есть поиск, категории, сортировка, наличие, пагинация и детали товара. При сетевой ошибке можно повторить запрос. Интернет нужен для данных и изображений.

Документация: https://dummyjson.com/docs/products
Для GitHub загрузите содержимое папки, без node_modules и dist.
