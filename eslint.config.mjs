import { eslint } from '@siberiacancode/eslint';

export default eslint(
  {
    typescript: true,
    react: true,
    jsx: true,
    next: true
  },
  {
    name: 'escord-frontend/ignores',
    ignores: ['node_modules', 'public', 'dist', '*.json', '**/.husky', 'src/components/ui/**']
  }
);
