import { useEffect, useMemo, useState } from 'react';
import Fuse from 'fuse.js';

const examples = [
  { name: 'Čelične cijevi', category: 'Crna metalurgija', terms: 'cijev cev profili čelik celik', href: '#metalurgija' },
  { name: 'Limovi i nosači', category: 'Crna metalurgija', terms: 'lim ploca ploča nosač nosac', href: '#metalurgija' },
  { name: 'Vijci i matice', category: 'Vijčana roba', terms: 'vijak vijci saraf šaraf matica', href: '#vijcana-roba' },
  { name: 'Panel ograde', category: 'Ograde i žice', terms: 'ograda panel zica žica pletivo', href: '#ograde' },
];
const normalise = (value: string) => value.toLocaleLowerCase('hr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const indexed = examples.map((item) => ({ ...item, searchable: normalise(`${item.name} ${item.category} ${item.terms}`) }));
const search = new Fuse(indexed, { keys: ['searchable'], threshold: .38, ignoreLocation: true });
export default function ProductSearch() {
  const [query, setQuery] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const results = useMemo(() => query.trim() ? search.search(normalise(query)).slice(0, 4).map(({ item }) => item) : [], [query]);
  return <div className="search-panel"><label htmlFor="product-search">Pretražite ogledne pojmove</label><div className="search-input"><span aria-hidden="true">⌕</span><input id="product-search" type="search" disabled={!ready} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Npr. cijevi, vijci, ograde" /></div><p className="search-note">Ogledni podaci za razvoj — ne prikazuju stvarnu dostupnost.</p><div className="search-results" aria-live="polite">{query.trim() && (results.length ? results.map((item) => <a key={item.name} href={item.href}><span><strong>{item.name}</strong><small>{item.category}</small></span><span aria-hidden="true">↗</span></a>) : <p>Nema rezultata. Pokušajte s drugim pojmom.</p>)}</div><p className="search-suggestions">ILI ISTRAŽITE: <a href="#metalurgija">PROFILI</a> <a href="#vijcana-roba">VIJCI</a> <a href="#ograde">OGRADE</a></p></div>;
}
