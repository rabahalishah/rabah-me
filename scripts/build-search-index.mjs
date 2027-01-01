// Runs Pagefind on the finished build. Pagefind indexes only pages that contain
// data-pagefind-body, but fails or indexes everything when there are none, so
// skip it until something searchable is published.
import { execSync } from 'node:child_process';
import { globSync, readFileSync } from 'node:fs';

const hasSearchablePage = globSync('dist/**/*.html').some((file) =>
  readFileSync(file, 'utf8').includes('data-pagefind-body'),
);

if (hasSearchablePage) {
  execSync('pagefind --site dist', { stdio: 'inherit' });
} else {
  console.log('No searchable pages: skipping the search index.');
}
