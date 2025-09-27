const eslintPluginPrettier = require('eslint-plugin-prettier');
const eslintPluginSimpleImportSort = require('eslint-plugin-simple-import-sort');
const eslintPluginImport = require('eslint-plugin-import');
const eslintPluginUnusedImports = require('eslint-plugin-unused-imports');

const { fixupPluginRules } = require('@eslint/compat');

const typescriptEslintParser = require('@typescript-eslint/parser');
const eslintJs = require('@eslint/js');

const { FlatCompat } = require('@eslint/eslintrc');
const { rules } = require('eslint-config-prettier');

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: eslintJs.configs.recommended,
  allConfig: eslintJs.configs.all
});

const languageOptions = {
  parser: typescriptEslintParser,
  ecmaVersion: 2022,
  sourceType: 'module',
  parserOptions: {
    tsconfigRootDir: __dirname,
    project: ['tsconfig.json'] // Changed from tsconfig.eslint.json
  }
};

module.exports = [
  {
    ignores: ['node_modules/**/*', 'dist/**/*', 'build/**/*', 'coverage/**/*', 'logs/**/*', '.nyc_output/**/*', '*.min.js', '**/*.d.ts']
  },
  {
    languageOptions: {
      globals: {
        // Node.js globals
        console: 'readonly',
        process: 'readonly',
        Buffer: 'readonly',
        __dirname: 'readonly',
        __filename: 'readonly',
        exports: 'readonly',
        global: 'readonly',
        module: 'readonly',
        require: 'readonly',
        setImmediate: 'readonly',
        clearImmediate: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly'
      }
    }
  },
  ...compat
    .extends(
      'eslint:recommended',
      'plugin:@typescript-eslint/recommended',
      'plugin:@typescript-eslint/recommended-requiring-type-checking',
      'plugin:prettier/recommended'
    )
    .map(config => ({
      ...config,
      files: ['**/*.ts']
    })),
  {
    files: ['**/*.ts'],
    plugins: {
      prettier: eslintPluginPrettier,
      'simple-import-sort': eslintPluginSimpleImportSort,
      import: fixupPluginRules(eslintPluginImport),
      'unused-imports': eslintPluginUnusedImports
    },
    languageOptions: languageOptions,
    rules: {
      // ========== ESLint built-in rules ==========
      'no-prototype-builtins': 'off',
      'arrow-parens': ['off', 'always'],
      'brace-style': ['off', 'off'],
      'eol-last': 'off',
      'import/order': 'off',
      'max-classes-per-file': ['error', 1],
      'max-len': [
        'error',
        {
          ignoreStrings: true,
          ignorePattern: '^import |^export |// |^( )*/\\S+',
          code: 140
        }
      ],
      'new-parens': 'off',
      'newline-per-chained-call': 'off',
      'no-extra-semi': 'off',
      'no-irregular-whitespace': 'off',
      'no-trailing-spaces': 'off',
      'quote-props': 'off',
      'space-before-function-paren': 'off',
      'space-in-parens': ['off', 'never'],
      'no-shadow': 'off',
      'id-denylist': 'off',
      'no-useless-escape': 'off',
      'comma-dangle': ['error', 'never'],
      'no-unused-vars': 'off',

      // ========== TypeScript ESLint rules ==========
      '@typescript-eslint/no-empty-function': [
        'error',
        {
          allow: ['arrowFunctions', 'methods']
        }
      ],
      '@typescript-eslint/dot-notation': 'off',
      '@typescript-eslint/semi': ['off', null],
      '@typescript-eslint/type-annotation-spacing': 'off',
      '@typescript-eslint/consistent-type-definitions': 'error',
      '@typescript-eslint/no-var-requires': 'error',
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_'
        }
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-this-alias': 'off',
      '@typescript-eslint/member-delimiter-style': [
        'off',
        {
          multiline: {
            delimiter: 'none',
            requireLast: true
          },
          singleline: {
            delimiter: 'semi',
            requireLast: false
          }
        }
      ],
      '@typescript-eslint/no-inferrable-types': [
        'off',
        {
          ignoreParameters: true
        }
      ],
      '@typescript-eslint/explicit-member-accessibility': [
        'error',
        {
          accessibility: 'explicit',
          overrides: {
            constructors: 'off'
          }
        }
      ],
      '@typescript-eslint/member-ordering': [
        'error',
        {
          default: [
            // Index signature
            'signature',
            // Fields
            'static-field',
            'public-instance-field',
            'protected-instance-field',
            'private-instance-field',
            'abstract-field',
            // Constructors
            'constructor',
            // Methods
            'static-method',
            'public-instance-method',
            'protected-instance-method',
            'private-instance-method',
            'abstract-method'
          ]
        }
      ],
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'default',
          format: ['camelCase'],
          leadingUnderscore: 'allow',
          trailingUnderscore: 'allow'
        },
        {
          selector: 'variable',
          format: ['camelCase', 'UPPER_CASE', 'PascalCase'],
          leadingUnderscore: 'allow'
        },
        {
          selector: 'parameter',
          format: ['camelCase'],
          leadingUnderscore: 'allow'
        },
        {
          selector: 'memberLike',
          modifiers: ['private'],
          format: ['camelCase'],
          leadingUnderscore: 'require'
        },
        {
          selector: 'typeLike',
          format: ['PascalCase']
        },
        {
          selector: 'enum',
          format: ['UPPER_CASE']
        },
        {
          selector: 'enumMember',
          format: ['PascalCase', 'UPPER_CASE']
        },
        {
          selector: 'interface',
          format: ['PascalCase']
        },
        {
          selector: 'import',
          format: null
        },
        {
          selector: 'property',
          format: null
        }
      ],
      '@typescript-eslint/explicit-function-return-type': [
        'warn',
        {
          allowExpressions: true,
          allowHigherOrderFunctions: true
        }
      ],
      '@typescript-eslint/prefer-nullish-coalescing': 'error',
      '@typescript-eslint/prefer-optional-chain': 'error',
      '@typescript-eslint/no-unnecessary-type-assertion': 'error',
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        {
          allowNumber: true,
          allowBoolean: true,
          allowAny: false,
          allowNullish: true
        }
      ],
      '@typescript-eslint/unbound-method': 'error',
      '@typescript-eslint/require-await': 'error',
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',

      // ========== MongoDB/Node.js specific TypeScript rules ==========
      '@typescript-eslint/no-unsafe-argument': 'warn',
      '@typescript-eslint/no-unsafe-assignment': 'warn',
      '@typescript-eslint/no-unsafe-call': 'warn',
      '@typescript-eslint/no-unsafe-member-access': 'warn',
      '@typescript-eslint/no-unsafe-return': 'warn',

      // ========== Prettier rules ==========
      'prettier/prettier': [
        'error',
        {
          endOfLine: 'auto',
          semi: true,
          singleQuote: true,
          trailingComma: 'none',
          printWidth: 140,
          tabWidth: 2
        }
      ],

      // ========== Import sort rules (optimized for Node.js/Express/MongoDB) ==========
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            // Node.js built-in modules
            ['^node:'],
            // External packages
            ['^@?\\w'],
            // Internal imports
            ['^@/(.*)$'],
            ['^~/(.*)$'],
            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
            ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
            // Style imports
            ['^.+\\.s?css$']
          ]
        }
      ],
      'simple-import-sort/exports': 'error',

      'import/first': 'error',
      'import/no-duplicates': 'error',
      'import/newline-after-import': 'error',

      // ========== Unused imports ==========
      'unused-imports/no-unused-imports': 'error'
    }
  },
  {
    files: ['**/*.spec.ts', '**/*.test.ts', '**/test/**/*.ts'],
    plugins: {
      prettier: eslintPluginPrettier
    },
    languageOptions: languageOptions,
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/unbound-method': 'off',
      'node/no-unpublished-import': 'off'
    }
  },

  // Configuration files (JavaScript)
  {
    files: ['*.js', '*.cjs'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script'
    },
    rules: {
      '@typescript-eslint/no-var-requires': 'off',
      'node/no-unpublished-require': 'off'
    }
  }
];
