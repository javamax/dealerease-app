import js from '@eslint/js';
import globals from 'globals';
import eslintReact from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import eslintImport from 'eslint-plugin-import';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

// Получаем текущий путь как ES-модуль
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('eslint').Linter.Config[]} */
export default tseslint.config(
  {
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      'import': eslintImport,
      'react': eslintReact,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      prettier: prettierPlugin,
    },
    settings: {
      react: {
        version: 'detect', // Автоматически определяет версию React из package.json
      },
      'import/resolver': {
        typescript: {
          // Используем относительные пути
          project: [
            path.join(__dirname, 'tsconfig.json'),
            path.join(__dirname, 'tsconfig.node.json'),
            path.join(__dirname, 'tsconfig.app.json'),
          ],
          noWarnOnMultipleProjects: true, // Отключаем предупреждение
        },
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
        },
      },
    },
  },
  {
    ignores: [
      'dist', // Игнорировать папку сборки
      'node_modules', // Игнорировать зависимости
      'eslint.config.js', // Игнорировать сам конфиг ESLint
      'vite.config.ts', // Игнорировать конфигурацию Vite
    ],
  },
  js.configs.recommended, // Базовые рекомендуемые правила ESLint
  ...tseslint.configs.recommended, // Рекомендуемые правила TypeScript

  // Базовые настройки парсера и окружения
  {
    languageOptions: {
      globals: {
        ...globals.browser, // Глобальные переменные браузера (window, document и т.д.)
        ...globals.node, // Глобальные переменные Node.js
        ...globals.es2020, // Глобальные переменные ES2020
      },

      // Использовать указанные tsconfig файлы
      parserOptions: {
        project: ['tsconfig.json', 'tsconfig.node.json', 'tsconfig.app.json'],
      },
    },
  },

  // Основные правила для TypeScript/TSX файлов
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      // Правила Prettier
      ...prettierPlugin.configs.recommended.rules,
      ...prettierConfig.rules,

      // Импорты
      'import/order': [
        'error',
        {
          groups: [
            'builtin', // Встроенные модули (node:...)
            'external', // Внешние зависимости
            'internal', // Внутренние пути (@/, ~/ и т.д.)
            'parent', // Импорты из родительских директорий
            'sibling', // Импорты из текущей директории
            'index', // index-файлы
            'object', // Типы (должны быть в конце)
            'type', // Типы (должны быть в конце)
          ],
          'newlines-between': 'never', // Пустые строки между группами
          alphabetize: {
            order: 'asc', // Сортировка по алфавиту
            caseInsensitive: true, // Без учета регистра
          },
          pathGroups: [
            {
              pattern: '@/**', // Группа для алиасов
              group: 'internal',
            },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
        },
      ],

      // Основные правила JavaScript
      'prefer-const': 'error', // Запрет на использование let вместо const

      // Ограничить количество строк в файле
      'max-lines': ['error', { max: 300, skipComments: true }],

      // Ограничить количество параметров функции
      'max-params': ['error', 3],

      // Фигурные скобки обязательны для многострочных блоков
      'curly': ['error', 'multi-line'],

      // Ограничить количество строк в функции
      'max-lines-per-function': ['error', { max: 100, skipComments: true }],

      // Ограничить вложенность колбэков
      'max-nested-callbacks': ['error', 3],

      // Минимальная длина идентификаторов
      'id-length': ['error', { min: 2, exceptions: ['_', 'i', 'j', 'x', 'y'] }],

      // Максимальная длина строки
      'max-len': [
        'error',
        {
          code: 120, // Основное ограничение
          ignorePattern: "(^import|^export|'$)", // Игнорировать импорты и экспорты
          ignoreUrls: true, // Игнорировать URL
          ignoreStrings: true, // Игнорировать строки
          ignoreTemplateLiterals: true, // Игнорировать шаблонные строки
        },
      ],

      // Правила TypeScript
      '@typescript-eslint/no-unused-vars': 'warn', // Предупреждение о неиспользуемых переменных
      '@typescript-eslint/consistent-type-imports': 'error', // Единообразие импортов типов
      '@typescript-eslint/no-explicit-any': 'warn', // Предупреждение при использовании any
      '@typescript-eslint/ban-ts-comment': 'warn', // Контроль комментариев TypeScript
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          prefer: 'type-imports', // Требовать import type для типов
          fixStyle: 'inline-type-imports', // Автофикс в inline-формате
        },
      ],

      // Правила безопасности
      'no-console': 'warn', // Предупреждение при использовании console.log
      'eqeqeq': ['error', 'always'], // Требовать строгое равенство (===)
      'no-implicit-coercion': 'error', // Запрет неявного приведения типов

      // Правила React
      // Предпочитать стрелочные функции для компонентов
      'react/function-component-definition': ['warn', { namedComponents: 'arrow-function' }],

      'react/jsx-curly-brace-presence': [
        'warn',
        {
          props: 'never', // Запретить фигурные скобки для строковых пропсов
          children: 'never', // Запретить фигурные скобки для строковых children
        },
      ],

      // Правила использования хуков
      'react-hooks/rules-of-hooks': 'error',

      // Контроль зависимостей эффектов
      'react-hooks/exhaustive-deps': 'error',

      // Правила для Fast Refresh
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // Требовать самозакрывающиеся теги для пустых компонентов
      'react/self-closing-comp': 'error', // <Component /> вместо <Component></Component>
    },
  },
);
