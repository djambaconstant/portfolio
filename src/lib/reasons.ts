// Séparé du schéma zod pour ne pas embarquer zod dans le navigateur.
export const reasons = ["recrutement", "client", "ia", "partenariat"] as const;
export type Reason = (typeof reasons)[number];
