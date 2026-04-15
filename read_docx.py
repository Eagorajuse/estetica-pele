import zipfile
import re
import sys

def extract_text_from_docx(docx_path):
    try:
        with zipfile.ZipFile(docx_path) as docx:
            xml_content = docx.read('word/document.xml').decode('utf-8')
            text = re.sub('<[^<]+>', ' ', xml_content)
            text = re.sub(' +', ' ', text)
            with open('output.txt', 'w', encoding='utf-8') as f:
                f.write(text.strip())
    except Exception as e:
        print(f"Error: {e}")

if __name__ == '__main__':
    extract_text_from_docx(sys.argv[1])
