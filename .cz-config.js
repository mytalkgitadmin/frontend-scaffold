// ES Module wrapper for CommonJS config
// cz-customizable은 .js 파일만 지원하므로 .cjs를 re-export
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
export default require('./.cz-config.cjs');
