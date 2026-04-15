import os

target_files = ['Artigo_PeleMap_FINAL_ABNT.html', 'Doc_Master_ABNT.html']

for filename in target_files:
    if os.path.exists(filename):
        with open(filename, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Específicos primeiro
        content = content.replace('Feira Interativa de Tecnologia e Ciências (FITEC) e ', '')
        content = content.replace('Feira Interativa de Tecnologia e Ciências (FITEC)', 'Prêmio Jovem Cientista')
        content = content.replace('- Relatório FITEC', '- Relatório')
        content = content.replace('FITEC', 'Prêmio Jovem Cientista')
        
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Limpos registros de FITEC em {filename}")
