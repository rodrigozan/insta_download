# Instagram Downloader

Aplicação full-stack para baixar posts, carrosséis e reels do Instagram.

## Tecnologias

- **Backend**: Python 3.12 + FastAPI + SQLite + yt-dlp
- **Frontend**: React 18 + Vite + Tailwind CSS
- **Infraestrutura**: Docker + Docker Compose

## Funcionalidades

- Download de posts, carrosséis e reels do Instagram
- Histórico de downloads com status em tempo real
- Filtragem por status (concluído, baixando, aguardando, com falha)
- Download direto do arquivo pelo navegador
- Interface responsiva com tema escuro

## Como usar

### Desenvolvimento local

**Backend:**
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Acesse: http://localhost:5173

### Docker Compose

```bash
docker-compose up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- Docs da API: http://localhost:8000/docs

## Estrutura do projeto

```
insta_download/
├── backend/
│   ├── main.py          # FastAPI app e endpoints
│   ├── database.py      # Configuração SQLite/SQLAlchemy
│   ├── models.py        # Modelos do banco de dados
│   ├── schemas.py       # Schemas Pydantic
│   ├── downloader.py    # Lógica de download com yt-dlp
│   ├── downloads/       # Arquivos baixados (gerado)
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/  # Componentes React
│   │   ├── hooks/       # Custom hooks
│   │   └── services/    # Chamadas à API
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/downloads` | Iniciar novo download |
| GET | `/api/downloads` | Listar downloads |
| GET | `/api/downloads/{id}` | Detalhes do download |
| GET | `/api/downloads/{id}/file` | Baixar arquivo |
| DELETE | `/api/downloads/{id}` | Remover download |

Documentação interativa: http://localhost:8000/docs

## Requisitos

- Python 3.12+
- Node.js 20+
- ffmpeg (para merge de vídeo/áudio)

> **Aviso**: Use esta ferramenta apenas para conteúdo que você tem permissão para baixar. Respeite os direitos autorais e os Termos de Serviço do Instagram.
