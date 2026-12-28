import { useEffect, useState } from "react";

/** true enquanto a media query casar. Lido já no 1º render (SPA, sem SSR). */
export function useMediaQuery(query: string): boolean {
  const [casa, setCasa] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setCasa(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return casa;
}

/** O visitante pediu economia de dados (Chrome/Android "Economia de dados"). */
function economiaDeDados(): boolean {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(c?.saveData);
}

/**
 * Efeitos pesados (vídeo de fundo, cena 3D) só em tela grande, sem
 * "reduzir movimento" e sem economia de dados. No celular eles nem baixam.
 */
export function usePodeEfeitoPesado(minLargura = 768): boolean {
  const telaGrande = useMediaQuery(`(min-width: ${minLargura}px)`);
  const reduzMovimento = useMediaQuery("(prefers-reduced-motion: reduce)");
  return telaGrande && !reduzMovimento && !(typeof navigator !== "undefined" && economiaDeDados());
}
