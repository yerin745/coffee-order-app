# 오늘의 커피 주문 앱

HTML, CSS, JavaScript로 만든 간단한 커피 주문 앱입니다. 별도 서버나 Node.js 설치 없이 GitHub Pages에서 실행할 수 있습니다.

## 포함 기능
- 커피 메뉴 6종 확인
- 장바구니 담기 및 수량 변경
- 주문자 이름과 매장/포장 선택 후 주문 접수
- 관리자 화면에서 주문 확인 및 상태 변경
- 메뉴별 재고 확인 및 수정

## GitHub에 올리는 방법
1. GitHub에서 저장소(repository)를 엽니다.
2. `Add file` → `Upload files`를 선택합니다.
3. 압축을 푼 폴더 안의 `index.html`, `style.css`, `script.js`, `README.md` 파일을 모두 업로드합니다.
4. 아래쪽의 `Commit changes`를 누릅니다.
5. 저장소의 `Settings` → `Pages`로 이동합니다.
6. `Deploy from a branch`를 선택하고 Branch는 `main`, 폴더는 `/ (root)`로 지정한 뒤 Save를 누릅니다.
7. 잠시 기다리면 `https://깃허브아이디.github.io/저장소이름/` 주소로 접속할 수 있습니다.

## 참고
이 버전은 학습용 프런트엔드 앱입니다. 주문과 재고는 현재 사용 중인 브라우저의 localStorage에 저장되므로 관리자와 고객이 서로 다른 기기에서 같은 데이터를 공유하지 않습니다. 실제 매장 운영에는 서버, 데이터베이스, 관리자 인증이 필요합니다.
