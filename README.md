# blog_games

티스토리 블로그에 iframe으로 임베드하기 위한 웹게임 모음입니다.
각 게임은 외부 리소스/CDN 없이 `index.html` 파일 하나로 완성되어 있으며, GitHub Pages로 배포합니다.

저장소 루트의 [`index.html`](index.html)은 전체 게임을 카드 형태로 모아 보여주는 포털(홈) 페이지입니다.

## 폴더 구조

```
games/
  <게임이름>/
    index.html
```

## 게임 목록

| 게임 | 경로 | 설명 |
|---|---|---|
| 틱택토 대전 | [`games/tictactoe`](games/tictactoe) | 1인 AI 대전(쉬움/보통/무적) + 로컬 2인 대전 |
| 기억력 카드 매칭 | [`games/memorymatch`](games/memorymatch) | 카드를 뒤집어 짝을 맞추는 메모리 게임 (1인 기록 도전 / 로컬 2인 대전, 난이도별 6/8/10쌍) |
| 비행 슈팅 | [`games/shooting`](games/shooting) | 도시부터 외계행성까지 이어지는 7스테이지 세로 슈팅. 스테이지별로 다른 보스/적기/배경, 아이템 7종(무기·폭탄·보호막·레이저·스피드·사이드건·1UP), 죽어도 10초 안에 이어하기, 1인/2인 협동(터치·마우스 드래그 + 키보드 지원) |
| 미로 탈출 | [`games/maze`](games/maze) | 초원·감옥·으스스한 폐허 3스테이지, 매판 새로 생성되는 미로를 60초 안에 탈출. 함정(가시·구덩이·늪), 아이템(무기·시간·마법·힌트), 3스테이지엔 적과 안개 시야. 키보드/D패드 지원 |

## GitHub Pages 배포

Settings → Pages → Source: `Deploy from a branch` → Branch: `main` / `/(root)`

배포 후 URL 형식:
```
포털(전체 목록): https://euiheonjeong.github.io/blog-games/
개별 게임:      https://euiheonjeong.github.io/blog-games/games/<게임이름>/
```

## 티스토리 삽입 방법

글쓰기 에디터를 HTML 모드로 전환 후 아래 형식으로 삽입:

```html
<iframe src="https://euiheonjeong.github.io/blog-games/games/<게임이름>/"
  width="100%" height="600" style="border:none; max-width:500px; display:block; margin:0 auto;">
</iframe>
```

## 새 게임 추가

```bash
mkdir -p games/<게임이름>
# games/<게임이름>/index.html 작성
# 루트 index.html의 게임 목록 카드에도 추가
git add games/<게임이름>/index.html index.html
git commit -m "Add <게임이름> game"
git push
```

## 공통 제작 규칙

- 파일 하나(`index.html`)로 완성, 외부 리소스/CDN 사용 금지
- PC/모바일(세로) 반응형, 터치 이벤트 지원, 가로 400~500px 폭에서도 정상 동작
- 시작 화면·종료 화면에 광고 슬롯(`#ad-slot-top`, `#ad-slot-bottom`) 포함
- 종료 시 페이지 새로고침 없이 같은 화면에서 재시작 가능
