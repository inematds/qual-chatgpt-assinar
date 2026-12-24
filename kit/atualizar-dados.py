"""Gera a cópia local da tabela para o navegador, inclusive quando aberto por arquivo."""
import json
from pathlib import Path

pasta = Path(__file__).resolve().parent
tabela = json.loads((pasta / "planos.json").read_text(encoding="utf-8"))
(pasta / "planos.js").write_text(
    "const tabelaDePlanos = " + json.dumps(tabela, ensure_ascii=False, indent=2) + ";\n",
    encoding="utf-8",
)
