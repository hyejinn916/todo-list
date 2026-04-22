# 📝 Todo List

할 일을 관리하고, 진행 상태 및 상세 정보를 확인할 수 있는 Todo 서비스입니다.
Next.js(App Router)와 TypeScript를 기반으로 구현되었습니다.

---

## 🛠 기술 스택

* **Framework**: Next.js 16 (App Router)
* **Language**: TypeScript
* **Styling**: Tailwind CSS
* **State Management**: React Hooks (useState, useEffect)
* **API 통신**: Fetch API

---

## 📂 프로젝트 구조

```bash
src/
  app/
    page.tsx                 # 메인 페이지
    items/
      [itemId]/page.tsx     # 상세 페이지

  components/
    common/
      Button.tsx
      Input.tsx
      TextArea.tsx
    todo/
      TodoInputBar.tsx
      TodoItem.tsx
      TodoSection.tsx

  lib/
    api/
      items.ts              # API 통신 로직

  types/
    item.ts                # 타입 정의

  utils/
    file.ts                # 파일 검증 유틸

public/
  large.svg
  todo.svg
  done.svg
  todo-empty.svg
  done-empty.svg
```

---

## ✨ 주요 기능

* 할 일 추가 및 목록 조회
* 진행 중 / 완료 상태 관리
* 상세 페이지에서 메모 및 이미지 수정
* 항목 삭제 기능

---

## 🎨 구현 포인트

* 공용 컴포넌트(Button, Input, TextArea) 분리
* 버튼 상태에 따른 스타일 분기 처리
* TODO / DONE 섹션별 empty UI 구현
* SVG를 활용한 UI 요소 구성

---

## 🔌 API 연동

* 항목 생성 / 조회 / 수정 / 삭제
* 이미지 업로드 기능 제공


