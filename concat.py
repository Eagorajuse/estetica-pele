import sys
files = ['Doc_Master_ABNT.html', 'secao1_introducao.html', 'secao2_desenvolvimento.html', 'secao3_objetivos_metodos.html', 'secao4_resultados_referencias.html']

with open('Artigo_PeleMap_FINAL_ABNT.html', 'w', encoding='utf-8') as outfile:
    for i, fname in enumerate(files):
        with open(fname, 'r', encoding='utf-8') as infile:
            content = infile.read()
            if i == 0:
                # Remove ending tags from the master template
                content = content.replace('</body>', '').replace('</html>', '')
            outfile.write(content)
            outfile.write('\n')
