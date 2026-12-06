export const withImports = (code: string, usesState: boolean) => (usesState ? `import { useState } from "react";\n\n${code}` : code);
