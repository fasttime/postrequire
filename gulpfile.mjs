import { rm }                           from 'node:fs/promises';
import { fileURLToPath }                from 'node:url';
import { parallel, series, src, task }  from 'gulp';
import syncReadable                     from 'sync-readable';

task
(
    'clean',
    async () =>
    {
        const options = { force: true, recursive: true };
        await rm('coverage', options);
    },
);

task
(
    'lint',
    syncReadable
    (
        async () =>
        {
            const { default: gulpESLintNew } = await import('gulp-eslint-new');

            const stream =
            src
            (
                [
                    '*.{js,json,mjs,ts}',
                    'test/**/*.js',
                    '!test/modules/malformed.js',
                ],
            )
            .pipe(gulpESLintNew({ warnIgnored: true }))
            .pipe(gulpESLintNew.format('compact'))
            .pipe(gulpESLintNew.failAfterError());
            return stream;
        },
    ),
);

task
(
    'test',
    async () =>
    {
        const { default: c8js } = await import('c8js');

        const mochaPath = fileURLToPath(import.meta.resolve('mocha/bin/mocha'));
        await c8js
        (
            mochaPath,
            ['--check-leaks', 'test/**/*.spec.js'],
            {
                reporter:       ['html', 'text-summary'],
                useC8Config:    false,
                watermarks:
                {
                    branches:   [90, 100],
                    functions:  [90, 100],
                    lines:      [90, 100],
                    statements: [90, 100],
                },
            },
        );
    },
);

task('default', series(parallel('clean', 'lint'), 'test'));
