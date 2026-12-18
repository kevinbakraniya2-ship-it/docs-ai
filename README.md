# Docs AI — Local PDF Study Assistant

**Ask a PDF. Verify every answer against clickable source pages.**

Docs AI is a local RAG (Retrieval-Augmented Generation) web application built with Django. Upload digital or scanned PDFs, ask questions, and get answers grounded in retrieved passages with direct links to the supporting pages—powered 100% locally via **Ollama** and **ChromaDB** with no external API keys.

![Python](https://img.shields.io/badge/Python-3.13-3776AB?style=flat-square&logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-Web_App-092E20?style=flat-square&logo=django)
![Ollama](https://img.shields.io/badge/Ollama-Qwen3_%2B_EmbeddingGemma-000000?style=flat-square)
![ChromaDB](https://img.shields.io/badge/ChromaDB-Vector_Store-FF6F00?style=flat-square)

---

## Demo

https://github.com/user-attachments/assets/842de89b-767f-47d5-a53d-6736da5cc646

---

## Key Features

- **Digital & Scanned PDF Support:** Extracts selectable text directly or falls back to **Tesseract OCR + Poppler** for scanned pages.
- **Local Semantic Search:** Generates page embeddings using **EmbeddingGemma** and stores/queries them locally in **ChromaDB**.
- **Local Answer Generation:** Synthesizes answers via **Qwen 3 (4B Instruct)** running on Ollama—zero external API keys required.
- **Source-Page Citations:** Links every answer back to the exact PDF pages so users can verify the response.
- **Owner-Only Access & Clean Deletion:** Enforces strict document ownership, topic-relevance filtering, and cascade cleanup (deleting a PDF removes its file, saved text, and ChromaDB vectors).
- **Automated Testing:** Verified with **38 passing automated tests** and GitHub Actions Django checks.

---

## Student Workflow

1. Create an account and upload a PDF (under 10 MB).
2. Open **Read text by page** once—Docs AI extracts text (or runs OCR) and saves it page by page.
3. Open **Ask this PDF** and ask a question—on the first search, Docs AI indexes missing page vectors and queries only that PDF.
4. Read the answer and click the source-page links to verify supporting passages.
5. Delete a PDF from **My PDFs** anytime to remove the file, text, and vectors.

---

## RAG Pipeline Architecture

```mermaid
flowchart TD
    subgraph Prepare[Prepare a PDF]
        A[Student uploads a PDF] --> B{PDF valid and under 10 MB?}
        B -- No --> C[Show an upload error]
        B -- Yes --> D[Save it to the student's account]
        D --> E[Open Read text by page]
        E --> F{Selectable text available?}
        F -- Yes --> G[Extract text page by page]
        F -- No, scanned PDF --> H[Read pages with OCR]
        G --> I[Save page text and page numbers]
        H --> I
    end

    subgraph Ask[Answer a question]
        J[Student asks about this PDF] --> K[Check for saved page vectors]
        K --> L{Are vectors missing?}
        L -- Yes --> M[EmbeddingGemma creates page vectors]
        L -- No --> N[Reuse existing vectors]
        M --> O[Search this PDF in ChromaDB]
        N --> O
        O --> P[Filter pages that do not match the topic]
        P --> Q{Relevant passages found?}
        Q -- No --> R[Show that the answer was not found]
        Q -- Yes --> S[Send passages to local Qwen]
        S --> T[Show answer and links to source pages]
    end

    I --> J
```

**Pipeline summary:** `PDF → Page Text (Extract/OCR) → Topic-Filtered ChromaDB Search → Local Qwen Answer + Page Citations`

---

## Local Stack

| Component | Role |
| --- | --- |
| **Django** | Authentication, document management, and web UI |
| **Tesseract OCR & Poppler** | Text extraction from scanned/image-based PDFs |
| **EmbeddingGemma** | Local embeddings for pages and queries |
| **ChromaDB** | Local vector storage and similarity search |
| **Qwen 3 4B Instruct (Ollama)** | Local answer generation from retrieved passages |

---

## Run on Windows

### 1. Prerequisites
Install [Python 3.13](https://www.python.org/downloads/), [Git for Windows](https://git-scm.com/downloads), and [Ollama](https://ollama.com/download/windows).

> Tesseract OCR and Poppler are only required for scanned/image-based PDFs.

### 2. Clone & Install Dependencies
```cmd
git clone https://github.com/kevinbakraniya2-ship-it/docs-ai.git
cd docs-ai
py -3.13 -m venv .venv
.venv\Scripts\activate
python -m pip install -r requirements.txt
```

### 3. Configure Environment Variables
```cmd
copy .env.example .env
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```
Paste the generated key into `DJANGO_SECRET_KEY` in `.env` (never commit `.env`).

For scanned PDFs, set your local OCR paths in `.env`:
```env
TESSERACT_CMD="C:/Program Files/Tesseract-OCR/tesseract.exe"
POPPLER_PATH="C:/path/to/Poppler/Library/bin"
```

### 4. Pull Local Ollama Models
```cmd
ollama pull qwen3:4b-instruct
ollama pull embeddinggemma
```

### 5. Migrate & Run
```cmd
python manage.py migrate
python manage.py runserver
```
Open http://127.0.0.1:8000/, sign up, upload a PDF, and run **Read text by page** before asking questions.

---

## Run Checks & Tests

```cmd
python manage.py check
python manage.py test
```

---

## Project Structure

```text
accounts/       Sign-up, sign-in, and dashboard
config/         Django settings and main URLs
core/           Shared pages and site layout
documents/      PDF upload, OCR, search, answers, and deletion
docs/           Project flowchart
media/          Local PDF files (gitignored)
.vector_store/  Local ChromaDB data (gitignored)
db.sqlite3      Local database (gitignored)
```

---

## Notes & Limitations

- OCR is configured for English; accuracy depends on scan quality.
- Supports PDFs up to 100 pages and stores up to 5,000 characters per page.
- All files, databases, and vectors stay local on your machine.
- Designed as a local study assistant, not a production multi-tenant deployment.

---

## Author

**Kevinkumar Bakraniya**
- GitHub: [@kevinbakraniya2-ship-it](https://github.com/kevinbakraniya2-ship-it)
- LinkedIn: [linkedin.com/in/kevin-bakraniya](https://www.linkedin.com/in/kevin-bakraniya/)
