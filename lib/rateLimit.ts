/**
 * Limite d'appels en mémoire : au plus `max` appels par clé (ici, l'adresse IP) dans une fenêtre de `windowMs`.
 * La fonction renvoyée répond `false` quand la limite est atteinte. En mémoire seulement : elle repart
 * de zéro à chaque redémarrage du serveur, ce qui suffit pour freiner les envois en rafale.
 */
export function createRateLimit(max: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return (key: string) => {
    const now = Date.now();
    for (const [k, entry] of hits) if (entry.resetAt <= now) hits.delete(k); // les fenêtres expirées sont oubliées
    const entry = hits.get(key) ?? { count: 0, resetAt: now + windowMs };
    entry.count++;
    hits.set(key, entry);
    return entry.count <= max;
  };
}
