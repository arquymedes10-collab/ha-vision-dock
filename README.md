# Vision Dock — Dashboard de Câmeras para Home Assistant

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Uma integração completa para **Home Assistant** com visual moderno **Glassmorphism / Dark**, feita para organizar suas câmeras visualmente e ter **botões de controle personalizáveis e PTZ logo abaixo da imagem de cada câmera**.

Inclui **dois modos de uso integrados**:
1. **Painel Dedicado no Menu Lateral** (`Câmeras` / configurável): central completa com filtros por cômodo/grupo, busca, ajuste de colunas, modo **Organizar** (arrastar e soltar, setas `◀`/`▶`, tamanhos `1×1`, `2×1`, `2×2`) e editor visual completo.
2. **Card Customizado para Lovelace** (`custom:vision-dock-card`): registrado automaticamente no seu Home Assistant com **editor visual** (sem precisar escrever YAML).

---

## Recursos

- **Visual Glassmorphism Dark**: cards translúcidos com bordas suaves, indicadores `LIVE` / `REC` / `OFFLINE` e modal em tela cheia.
- **Botões de controle abaixo da câmera**: adicione botões de luz, portão, fechadura, sirene, scripts, foto (snapshot), gravação, PTZ ou qualquer serviço do Home Assistant diretamente abaixo do vídeo — com brilho automático indicando se a entidade está ligada/aberta.
- **Organização visual sem YAML**:
  - Arraste e solte (`Drag & Drop`) ou use as setas `◀` `▶` para reordenar suas câmeras.
  - Redimensione cards entre **1×1**, **2×1** (largo) e **2×2** (destaque).
  - Salva automaticamente no Home Assistant (`.storage/vision_dock.config`), sincronizando entre computador, tablet e celular.
- **Controle PTZ integrado**: suporte a câmeras **ONVIF** ou por **entidades individuais** (`button.*`, `script.*`).
- **Zero dependências externas**: frontend em Web Components nativos, pronto para instalar direto via HACS.

---

## Instalação via HACS (Recomendado)

1. No Home Assistant, abra o **HACS**.
2. Clique nos **3 pontos** no canto superior direito → **Repositórios personalizados** (*Custom repositories*).
3. Cole a URL do seu repositório no GitHub e selecione a categoria **Integração** (*Integration*).
4. Clique em **Adicionar**, procure por **Vision Dock** e instale.
5. Reinicie o Home Assistant.
6. Vá em **Configurações → Dispositivos e Serviços → Adicionar Integração**, procure por **Vision Dock** e conclua o assistente.

---

## Instalação Manual

1. Copie a pasta `custom_components/vision_dock` para dentro da pasta `/config/custom_components/` do seu Home Assistant.
2. Reinicie o Home Assistant.
3. Adicione a integração em **Configurações → Dispositivos e Serviços → Adicionar Integração → Vision Dock**.

---

## Como usar o Card no Lovelace (Opcional)

Além do painel no menu lateral, você pode adicionar o card em qualquer dashboard existente:

1. Edite um dashboard → **Adicionar Cartão** → procure por **Vision Dock Camera Card**.
2. Configure tudo pela interface visual, ou via YAML:

```yaml
type: custom:vision-dock-card
entity: camera.entrada_principal
name: Entrada Principal
stream_mode: live
aspect_ratio: 16:9
ptz:
  enabled: true
  mode: onvif
  show_inline: false
buttons:
  - label: Luz
    icon: mdi:lightbulb
    action_type: toggle
    entity_id: light.entrada
  - label: Portão
    icon: mdi:gate
    action_type: toggle
    entity_id: cover.portao_garagem
  - label: PTZ
    icon: mdi:pan
    action_type: ptz-toggle
  - label: Foto
    icon: mdi:camera
    action_type: snapshot
```

---

## Como publicar no GitHub

1. Atualize `@seu-usuario` em `custom_components/vision_dock/manifest.json` caso faça um fork.
2. Crie um repositório no GitHub (ex: `ha-vision-dock`).
3. Na pasta do projeto, execute:

```bash
git init
git add .
git commit -m "feat: initial release of Vision Dock"
git branch -M main
git remote add origin https://github.com/arquymedes10-collab/ha-vision-dock.git
git push -u origin main
```

4. Crie uma **Release** (`v1.0.0`) no GitHub para que o HACS reconheça a versão automaticamente.
