import os

target_files = ['Artigo_PeleMap_FINAL_ABNT.html', 'Doc_Master_ABNT.html']
names_to_remove = [
    '<p>LAIS MARIA CALISTRO DOS SANTOS</p>',
    '<p>VINICIUS DOS SANTOS MENGATTO</p>',
    '<p>ANA LUIZA ALVARENGA BASTOS</p>'
]

for filename in target_files:
    if os.path.exists(filename):
        with open(filename, 'r', encoding='utf-8') as f:
            content = f.read()
        
        content = content.replace(names_to_remove[0], '<p>[NOME DO ALUNO 1]</p>')
        content = content.replace(names_to_remove[1], '<p>[NOME DO ALUNO 2]</p>')
        content = content.replace(names_to_remove[2], '<p>[NOME DO ALUNO 3]</p>')
        
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Removed names from {filename}")
