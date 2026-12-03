import { z } from "zod";

// Desliga a sonda de `new Function` do zod antes de qualquer schema ser criado:
// com a CSP estrita da página, o Firefox registra a tentativa no console.
z.config({ jitless: true });

export { z };
