# 고성훈 포트폴리오

던파플래너(개인)와 GapCheck(팀)를 케이스 스터디로 정리한 정적 사이트입니다. GitHub Pages로 배포합니다.

공개 주소는 배포가 끝나면 `https://koseonghoon.github.io/Web_Portfolio/` 입니다.

## 로컬 실행

```bash
npm install
npm run dev
```

개발 서버는 4317 포트를 사용합니다.

## 배포

`main`에 푸시하면 GitHub Actions가 정적 파일을 만들어 Pages에 올립니다. 저장소 Settings → Pages의 소스는 GitHub Actions입니다.

로컬에서 Pages와 같은 경로로 빌드하려면:

```bash
NEXT_PUBLIC_BASE_PATH=/Web_Portfolio npm run build
```

결과물은 `out/`에 생깁니다.
