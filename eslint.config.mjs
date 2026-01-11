import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import unusedImports from 'eslint-plugin-unused-imports';
import importOrder from 'eslint-plugin-import';

export default defineConfig([
    {
        files: ['**/*.{ts,mts,cts}'],
        languageOptions: {
            ecmaVersion: 2018,
            sourceType: 'module',
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
        plugins: {
            js,
            '@typescript-eslint': tseslint.plugin,
            'unused-imports': unusedImports,
            import: importOrder,
        },
        extends: [js.configs.recommended, ...tseslint.configs.recommended, prettier],
        rules: {
            'no-unused-vars': 'off',
            'no-undef': 'warn',
            'no-console': 'warn',
            'import/no-unresolved': 'off',
            'no-lonely-if': 'error',
            'no-empty': ['error', { allowEmptyCatch: true }],
            'max-params': ['error', 5],
            'func-names': ['error', 'always'],
            'arrow-body-style': 'off',
            'linebreak-style': 'off',
            'no-debugger': 'off',
            'class-methods-use-this': 'off',
            'comma-dangle': 'off',
            'import/no-cycle': 'off',
            'import/no-extraneous-dependencies': 'off',
            'import/order': 'off',
            'import/prefer-default-export': 'off',
            'jsx-a11y/anchor-is-valid': 'off',
            'max-len': 'off',
            'no-param-reassign': 'off',
            'no-plusplus': 'off',
            'no-return-assign': 'off',
            'object-curly-newline': 'off',
            'import/extensions': 'off',
            'prettier/prettier': 'off',
            'lines-between-class-members': ['error', 'always', { exceptAfterSingleLine: true }],
            'consistent-return': 'off',
            'no-useless-constructor': 'off',
            camelcase: 'off',
            'operator-linebreak': 'off',
            indent: 'off',
            'no-shadow': 'off',
            // TypeScript rules
            '@typescript-eslint/explicit-member-accessibility': 0,
            '@typescript-eslint/explicit-function-return-type': 0,
            '@typescript-eslint/no-parameter-properties': 0,
            '@typescript-eslint/interface-name-prefix': 0,
            '@typescript-eslint/explicit-module-boundary-types': 0,
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/ban-types': 'off',
            '@typescript-eslint/no-var-requires': 'off',
            '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
            '@typescript-eslint/no-shadow': 'off',
            '@typescript-eslint/no-require-imports': 'error',
            'unused-imports/no-unused-imports': 'error',
            'import/order': [
                'error',
                {
                    groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
                    'newlines-between': 'always',
                    alphabetize: {
                        order: 'desc',
                        caseInsensitive: true,
                    },
                },
            ],
        },
        ignores: ['node_modules', 'dist'],
    },
    {
        files: ['**/*.{js,mjs,cjs}'],
        rules: {
            '@typescript-eslint/no-require-imports': 'off',
        },
    },
]);
