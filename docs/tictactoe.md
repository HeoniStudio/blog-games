# 틱택토 대전

- 경로: `games/tictactoe/index.html`
- 배포 URL: https://euiheonjeong.github.io/blog-games/games/tictactoe/

| 시작 화면 | 플레이 화면 |
|---|---|
| ![시작 화면](screenshots/tictactoe-start.png) | ![플레이 화면](screenshots/tictactoe-play.png) |

## 개요

AI와 대결하거나 친구와 한 기기로 번갈아 두는 틱택토 게임입니다. 가로·세로·대각선 중 한 줄을 먼저 완성하면 승리합니다.

## 모드

- **1인 플레이 (AI와 대전)**: 플레이어는 X, AI는 O를 둡니다.
- **로컬 2인 대전**: 한 기기에서 번갈아 둡니다.

## 선택 옵션

- 보드 크기: 3x3 / 4x4 / 5x5
- AI 난이도(1인 모드에서만): 쉬움 / 보통 / 무적

## 조작

- 원하는 칸을 탭(터치) 또는 클릭합니다.
- 칸은 `<button>` 요소라 키보드와 스크린리더로도 조작할 수 있습니다.

## 화면 구성

모드 선택 → 대국 → 결과 → 다시하기 / 모드 다시 선택 / 그만하기. 전적(Player / 무승부 / AI)을 상단에 표시하고, 새로고침 없이 같은 화면에서 재시작할 수 있습니다.
