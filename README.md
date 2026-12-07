<div align="center">

# 🏔️ Celeste Classic — PS3 Edition

**Um port nativo e turbinado de *Celeste Classic* (PICO-8 / ccleste) para PlayStation 3.**

[![Platform](https://img.shields.io/badge/Platform-PlayStation%203-003791?style=for-the-badge&logo=playstation)](https://github.com/Darkz1to)
[![Title ID](https://img.shields.io/badge/Title%20ID-CCLE00001-8A2BE2?style=for-the-badge)](https://github.com/Darkz1to)
[![Engine](https://img.shields.io/badge/Built%20with-PSL1GHT%20%26%20SDL-FF1493?style=for-the-badge)](https://github.com/ps3dev/PSL1GHT)
[![Version](https://img.shields.io/badge/Version-1.0.0-success?style=for-the-badge)](https://github.com/Darkz1to)

</div>

---

## ✨ Sobre o Jogo

**Celeste Classic — PS3 Edition** traz a experiência original de escalada criada por Maddy Thorson e Noel Berry diretamente para o **PlayStation 3** (HEN / CFW), rodando a **60 FPS** nativos com recursos exclusivos pensados para o console.

Escale os 30 níveis desafiadores da montanha, colete todos os morangos ocultos e desbloqueie conquistas locais enquanto joga sozinho ou com alguém no modo cooperativo!

---

## 🚀 O que há nesta versão

* 🎮 **Port Nativo em C / SDL (PSL1GHT):** Desempenho fluido em 60 FPS sem necessidade de emuladores externos.
* 👥 **Modo Co-op Local:** Jogue com 2 controles simultaneamente na mesma tela.
* 🎨 **Personalização de Personagem:** Troque cores, estilos e visuais diretamente no jogo.
* 🏆 **Sistema de Troféus Locais:** Desbloqueie conquistas internas por tempo, morangos coletados e desafios concluídos.
* 📺 **Filtros Visuais (CRT / Scanlines):** Alterne entre o visual pixel-art nítido ou o efeito retrô de TV de tubo.
* 🌐 **Suporte a Multiplayer / Relay em Rede:** Conecte-se e compartilhe partidas.
* 🔄 **Verificador de Atualizações Integrado:** Sistema pronto para buscar novas versões diretamente deste repositório.

---

## 🕹️ Controles (DualShock 3 / DualShock 4)

| Botão | Ação no Jogo |
| :--- | :--- |
| **D-Pad / Analógico Esquerdo** | Mover / Mirar Dash (8 direções) |
| **✕ (Cruz)** | Pular |
| **▢ (Quadrado) / ◯ (Bola)** | Dash |
| **START** | Pausar / Abrir Menu de Opções |
| **SELECT** | Reiniciar Fase Rápido / Atalhos |

---

## 📦 Instalação no PlayStation 3

1. Baixe o arquivo `.pkg` mais recente na aba **[Releases](../../releases)** deste repositório.
2. Copie o `.pkg` para a raiz de um pendrive formatado em **FAT32** (ou envie via FTP para `/dev_hdd0/packages/`).
3. No PS3 (com **HEN** ou **CFW** ativado), vá até **Package Manager → Install Package Files**.
4. Selecione o pacote **`UP0001-CCLE00001_00-0000000000000000.pkg`** e instale.
5. Inicie o jogo diretamente pela **XMB**!

---

## 🔄 Como funciona o Sistema de Atualização (Para o Desenvolvedor)

Este repositório já está configurado com os arquivos necessários para checagem de versão e página web:

* **`version.json`** e **`version.txt`**: Contêm os metadados da versão atual (`1.0.0`), changelog e o link direto do `.pkg` na Release do GitHub.
* **`index.html`**: Página inicial estilizada que transforma este repositório em um site oficial via **GitHub Pages**.

### Passo a passo para publicar uma nova versão:
1. Vá na aba **Releases → Draft a new release** no GitHub.
2. Crie uma tag (ex: `v1.0.1`), anexe o seu novo arquivo `.pkg` e publique.
3. Edite o arquivo `version.json` aqui no repositório atualizando o campo `"version"` e a `"pkg_url"` com o link do novo `.pkg` da Release.

---

<div align="center">
  <sub>Desenvolvido por <b>Darkz1to</b> • Feito para PlayStation 3</sub>
</div>
