import type { SourcePage } from './types';

/** Self-contained DOM reader: also runs inside Playwright's page context. */
export function extractInfobox(input?: ParentNode | void): Pick<SourcePage, 'infobox' | 'infoboxImages' | 'infoboxText'> {
    const root = input ?? document;
    const boxes = [...root.querySelectorAll('.druid-infobox, .portable-infobox, table.infobox, aside.infobox')];
    const text = (node: Element): string => ((node as HTMLElement).innerText ?? node.textContent ?? '').trim();
    const links = (node: Element) => [...node.querySelectorAll<HTMLAnchorElement>('a[href]')].map(link => ({
        text: text(link), title: link.title, url: link.href,
    }));
    const infobox: NonNullable<SourcePage['infobox']> = [];
    for (const box of boxes) {
        for (const field of box.querySelectorAll('.druid-row')) {
            const label = field.querySelector('.druid-label');
            const value = field.querySelector('.druid-data');
            if (label && value) { infobox.push({ label: text(label), value: text(value), links: links(value) }); }
        }
        for (const field of box.querySelectorAll('.pi-data')) {
            const label = field.querySelector('.pi-data-label');
            const value = field.querySelector('.pi-data-value');
            if (label && value) { infobox.push({ label: text(label), value: text(value), links: links(value) }); }
        }
        if (box.matches('table')) {
            for (const row of box.querySelectorAll('tr')) {
                const cells = [...row.children].filter(cell => cell.matches('th,td'));
                if (cells.length < 2) { continue; }
                infobox.push({ label: text(cells[0]), value: cells.slice(1).map(text).join('\n'), links: cells.slice(1).flatMap(links) });
            }
        }
    }
    const infoboxImages = boxes.flatMap(box => [...box.querySelectorAll<HTMLImageElement>('img')].map(image => ({
        url: new URL(image.getAttribute('data-src') || image.currentSrc || image.src, image.baseURI).href, alt: image.alt,
    }))).filter(image => /^https?:\/\//i.test(image.url));
    return { infobox, infoboxImages, infoboxText: boxes.map(text).join('\n') };
}
