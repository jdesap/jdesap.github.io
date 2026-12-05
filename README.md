# jdesap.github.io

Sito personale di Jude De Sa’Pinto, pubblicato su [GitHub Pages](https://jdesap.github.io).

La home è in `index.html`. Il menu comune è in `_layouts/site.html`, le palette e gli sfondi sono in `assets/css/style.css`, il cursore dei temi e il movimento del titolo allo scroll sono in `assets/js/site.js`. Il tema scelto è salvato nel browser.

Quando modifichi il CSS o il JavaScript, aggiorna il parametro `v` del relativo URL in `_layouts/site.html` per far scaricare il file nuovo ai browser.

Per un’anteprima completa, usa Jekyll dalla radice del repository. Esegui `jekyll serve --destination /tmp/jdesap-preview` e apri [localhost:4000](http://localhost:4000). [Guida di GitHub all’anteprima locale](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/testing-your-github-pages-site-locally-with-jekyll).

Per aggiungere altre pagine al sito, inserisci i link in `_layouts/site.html`. Il sito resta statico e GitHub Pages esegue la build. Le vecchie pagine sono recuperabili dalla cronologia Git.

## Come pubblicare una dispensa

1. Apri la [cartella `dispense` su GitHub](https://github.com/jdesap/jdesap.github.io/tree/main/dispense).
2. Seleziona **Add file** → **Upload files** e trascina il PDF. Usa un nome leggibile, per esempio `Algebra - Gruppi e sottogruppi.pdf`.
3. Premi **Commit changes** su `main`. Se GitHub propone un nuovo ramo, completa la pull request su `main`.
4. Quando GitHub Pages ha finito di pubblicare, il file compare in [Dispense](https://jdesap.github.io/dispense/). Il titolo si ricava dal nome del file.

Con GitHub Desktop, copia i file nella cartella locale `dispense/`, fai **Commit to main** e poi **Push origin**. Puoi usare sottocartelle come `dispense/Algebra/`. Sono elencati PDF, ZIP, TXT, TEX, DOCX, ODT, PPTX, EPUB, PNG e JPEG. I file sono pubblici. Dal browser puoi caricare fino a 25 MiB per file. [Guida al caricamento su GitHub](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).

## Immagini

I retini in `assets/img` sono ritagli rielaborati in PNG trasparenti. Il CSS usa il canale alfa come maschera per applicare il colore di ciascun tema.

| Tema | Originale | Licenza |
| --- | --- | --- |
| Indaco | [Macaone di F. Nemos, tavola del 1895](https://commons.wikimedia.org/wiki/File:Papilio_machaon_by_Nemos.jpg) | Pubblico dominio |
| Carta | [Lucano, Henri Milne-Edwards, 1841](https://commons.wikimedia.org/wiki/File:Courslmentai00miln_0478_Fig_338_Stag_beetle.jpg) | Pubblico dominio |
| Dracula | [Discalia medusina, Ernst Haeckel, tavola 17](https://commons.wikimedia.org/wiki/File:Discalia_medusina2.png) | Pubblico dominio |
| Gruvbox | [Insetto foglia, figura 3B di Cumming et al., 2020](https://commons.wikimedia.org/wiki/File:Phyllium_giganteum_(10.3897-zookeys.913.49044)_Figure_3.jpg) | CC0 |
| Nord | [Porpema medusa, Ernst Haeckel, tavola 17](https://commons.wikimedia.org/wiki/File:Porpema_medusa3.png) | Pubblico dominio |
