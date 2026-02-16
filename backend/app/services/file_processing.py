import pdfplumber
import docx
import requests
from bs4 import BeautifulSoup

def extract_text_from_pdf(file_path_or_bytes):
    with pdfplumber.open(file_path_or_bytes) as pdf:
        text = ""
        for page in pdf.pages:
            text += page.extract_text() or ""
    return text

def extract_text_from_docx(file_path_or_bytes):
    doc = docx.Document(file_path_or_bytes)
    full_text = []
    for para in doc.paragraphs:
        full_text.append(para.text)
    return '\n'.join(full_text)

def extract_text_from_url(url: str):
    response = requests.get(url)
    soup = BeautifulSoup(response.content, 'html.parser')
    # Extract text from p, h1, h2, h3 tags mainly
    paragraphs = soup.find_all(['p', 'h1', 'h2', 'h3'])
    text = '\n'.join([p.get_text() for p in paragraphs])
    return text
