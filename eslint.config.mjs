import { join }                             from 'node:path';
import { createConfig, noParserConfig }     from '@origin-1/eslint-config';
import eslintPluginOrigin1                  from '@origin-1/eslint-plugin';
import { globalIgnores, includeIgnoreFile } from 'eslint/config';
import globals                              from 'globals';

const gitignoreFile = join(import.meta.dirname, '.gitignore');
const config =
await createConfig
(
    includeIgnoreFile(gitignoreFile, { gitignoreResolution: true }),
    globalIgnores(['packages']),
    noParserConfig,
    {
        files:              ['**/*.js'],
        ignores:
        ['gulpfile.js', 'test/modules/import-postrequire.js', 'test/modules/malformed.js'],
        jsVersion:          5,
        languageOptions:    { globals: globals.node, sourceType: 'commonjs' },
    },
    {
        files:              ['gulpfile.js'],
        jsVersion:          2025,
        languageOptions:    { sourceType: 'commonjs' },
    },
    {
        files:              ['test/modules/import-postrequire.js'],
        jsVersion:          2020,
        languageOptions:    { sourceType: 'commonjs' },
    },
    {
        files:              ['test/**/*.spec.js'],
        languageOptions:    { globals: globals.mocha },
    },
    {
        files:              ['*.mjs'],
        jsVersion:          2025,
        languageOptions:    { globals: globals.nodeBuiltin },
    },
    {
        files:              ['**/*.ts'],
        tsVersion:          'latest',
    },
    {
        files:              ['**/*.json'],
        jsonVersion:        'standard',
    },
    {
        files:              ['**/tsconfig.json'],
        language:           'json/jsonc',
        languageOptions:    { allowTrailingCommas: true },
    },
    {
        files:              ['**/package.json'],
        plugins:            { '@origin-1': eslintPluginOrigin1 },
        rules:              { '@origin-1/package-json-fields': 'error' },
    },
);

export default config;
