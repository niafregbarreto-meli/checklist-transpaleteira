#!/usr/bin/env python3
"""
Script para subir o Checklist de Transpaleteira ao Grid Mercado Livre

Uso:
    python3 upload-to-grid.py --token YOUR_TOKEN [--file checklist-standalone.html]

Configuração:
    - Configure a URL base do Grid em GRID_API_BASE
    - Obtenha o token em: https://grid.adminml.com/my (Configurações > API Tokens)
"""

import requests
import argparse
import json
import os
from pathlib import Path
from datetime import datetime

# Configuração do Grid
GRID_API_BASE = "https://grid.adminml.com/api/v1"
GRID_VIEWER_BASE = "https://grid.adminml.com/d"

# Metadata do documento
DOCUMENT_METADATA = {
    "title": "Checklist de Transpaleteira - Operação Um",
    "description": "Checklist interativo para inspeção de transpaleteiras conforme NR-11",
    "tags": ["transpaleteira", "checklist", "segurança", "nr-11", "operações"],
    "category": "Segurança & Conformidade",
    "version": "1.0.0",
}


def upload_file(file_path: str, token: str, verbose: bool = True) -> dict:
    """
    Faz upload do arquivo HTML para o Grid.

    Args:
        file_path: Caminho do arquivo HTML
        token: Token de autenticação do Grid
        verbose: Se deve imprimir informações detalhadas

    Returns:
        Resposta da API com dados do documento criado
    """
    if not os.path.exists(file_path):
        print(f"❌ Erro: Arquivo não encontrado: {file_path}")
        return None

    file_size = os.path.getsize(file_path)
    file_size_mb = file_size / (1024 * 1024)

    if verbose:
        print(f"📄 Arquivo: {file_path}")
        print(f"📊 Tamanho: {file_size_mb:.2f} MB")

    # Preparar headers
    headers = {
        "Authorization": f"Bearer {token}",
        "X-Caller-Id": "checklist-transpaleteira",
    }

    # Ler arquivo
    with open(file_path, "rb") as f:
        file_content = f.read()

    # Preparar dados multipart
    files = {"file": (Path(file_path).name, file_content, "text/html")}
    data = {
        "metadata": json.dumps(DOCUMENT_METADATA),
    }

    # Upload
    url = f"{GRID_API_BASE}/documents"

    if verbose:
        print(f"\n🚀 Fazendo upload para: {url}")
        print(f"📌 Título: {DOCUMENT_METADATA['title']}")
        print(f"🏷️  Tags: {', '.join(DOCUMENT_METADATA['tags'])}")

    try:
        response = requests.post(url, headers=headers, files=files, data=data, timeout=30)
        response.raise_for_status()

        result = response.json()

        if verbose:
            print(f"\n✅ Upload realizado com sucesso!")
            print(f"📋 ID do Documento: {result.get('id')}")
            print(f"🔗 Link de Visualização: {GRID_VIEWER_BASE}/{result.get('id')}/view")
            print(f"📥 Link de Download: {GRID_VIEWER_BASE}/{result.get('id')}/download")

        return result

    except requests.exceptions.RequestException as e:
        print(f"\n❌ Erro na requisição: {e}")
        if hasattr(e.response, "text"):
            print(f"Resposta: {e.response.text}")
        return None


def set_permissions(doc_id: str, token: str, shared_with: list = None) -> bool:
    """
    Define permissões do documento (compartilhamento).

    Args:
        doc_id: ID do documento
        token: Token de autenticação
        shared_with: Lista de usuários/emails para compartilhar

    Returns:
        True se sucesso, False caso contrário
    """
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
    }

    # Por padrão, compartilhar com Operações Um
    if not shared_with:
        shared_with = ["operacoes-um@mercadolivre.com"]

    payload = {"shared_with": shared_with, "visibility": "team"}

    url = f"{GRID_API_BASE}/documents/{doc_id}/permissions"

    try:
        response = requests.put(url, headers=headers, json=payload, timeout=30)
        response.raise_for_status()
        print(f"✅ Permissões definidas: {', '.join(shared_with)}")
        return True
    except requests.exceptions.RequestException as e:
        print(f"⚠️  Erro ao definir permissões: {e}")
        return False


def main():
    parser = argparse.ArgumentParser(
        description="Upload Checklist de Transpaleteira ao Grid Mercado Livre"
    )
    parser.add_argument("--token", required=True, help="Token de autenticação do Grid")
    parser.add_argument(
        "--file",
        default="checklist-standalone.html",
        help="Arquivo HTML a fazer upload (default: checklist-standalone.html)",
    )
    parser.add_argument(
        "--share-with",
        nargs="+",
        help="Emails para compartilhar o documento",
    )
    parser.add_argument(
        "--no-share", action="store_true", help="Não compartilhar o documento"
    )
    parser.add_argument(
        "-v", "--verbose", action="store_true", help="Modo verboso"
    )

    args = parser.parse_args()

    print("🚀 Grid Upload - Checklist Transpaleteira")
    print("=" * 50)

    # Upload
    result = upload_file(args.file, args.token, verbose=True)

    if not result:
        print("\n❌ Upload falhou!")
        return 1

    doc_id = result.get("id")

    # Permissões
    if not args.no_share:
        print()
        set_permissions(doc_id, args.token, args.share_with)

    print("\n" + "=" * 50)
    print(f"✅ Sucesso! Seu checklist está em:")
    print(f"   {GRID_VIEWER_BASE}/{doc_id}/view")
    print()

    return 0


if __name__ == "__main__":
    exit(main())
