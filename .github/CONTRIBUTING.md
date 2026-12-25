# PlayCanvas 엔진에 기여하기

PlayCanvas에 기여해 주셔서 감사합니다. 오타 수정부터 큰 기능 추가까지, 이 문서에서 작업을 시작하는 방법을 안내합니다.

## 목차

- [빠른 시작](#빠른-시작)
- [개발 환경 설정](#개발-환경-설정)
- [기여 방법](#기여-방법)
- [변경 사항 테스트](#변경-사항-테스트)
- [풀 리퀘스트 제출](#풀-리퀘스트-제출)
- [도움이 필요한 경우](#도움이-필요한-경우)
- [코딩 규칙](#코딩-규칙)

## 빠른 시작

**간단한 버그 수정이나 문서 갱신**은 다음 순서로 진행합니다.

1. 저장소를 포크합니다.
2. `git checkout -b fix-issue-123`으로 브랜치를 만듭니다.
3. 변경 사항을 작성합니다.
4. `npm test`를 실행합니다.
5. 풀 리퀘스트(PR)를 제출합니다.

**변경 규모가 크거나 새 기능을 추가하는 경우** 아래 지침을 읽고, 먼저 이슈를 열어 접근 방법을 논의하는 것도 좋습니다.

## 개발 환경 설정

1. 저장소를 **포크하고 복제**합니다.

   ```bash
   git clone https://github.com/YOUR_USERNAME/engine.git
   cd engine
   ```

2. **의존성**을 설치합니다.

   ```bash
   npm install
   ```

3. 제대로 동작하는지 **테스트**를 실행합니다.

   ```bash
   npm test
   ```

4. 테스트할 엔진 빌드가 필요하면 다음을 실행합니다(선택 사항).

   ```bash
   npm run build
   ```

## 기여 방법

1. 참여할 작업을 찾으려면 ["good first PR" 라벨](https://github.com/playcanvas/engine/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+PR%22)을 살펴보세요.
2. PR 아이디어에 관해 도움이나 조언이 필요하면 [Issues](https://github.com/playcanvas/engine/issues)에서 대화를 시작하세요.
3. 아래 코딩 규칙을 읽습니다.
4. PR마다 한 가지 기능에 집중해 작게 유지합니다.
5. 풀 리퀘스트를 제출합니다.

#### 팁

버그나 문서의 오류를 고친 PR을 환영합니다. 무엇부터 시작할지 모르겠다면 [열린 이슈](https://github.com/playcanvas/engine/issues)를 둘러보거나 대화를 시작해 보세요. 엔진의 큰 부분을 바꾸거나 중요한 기능을 추가할 때는 진행 방법을 먼저 논의하는 편이 좋습니다. [포럼](https://forum.playcanvas.com/)에서도 의견을 나눌 수 있습니다.

작고 목적이 분명한 PR일수록 검토하기 쉽고 병합도 빠릅니다. 규모가 큰 PR은 따로 테스트하고 병합할 수 있도록 여러 개로 나눠 주세요.

## 변경 사항 테스트

PlayCanvas는 단위 테스트에 [Mocha](https://mochajs.org/)와 [Chai](https://www.chaijs.com/)를 사용합니다.

### 실행 명령

```bash
# 전체 테스트 실행
npm test

# 커버리지 보고서와 함께 테스트 실행
npm run test:coverage
```

### 테스트 작성

- **기능을 새로 추가하면** 제대로 동작하는지 확인하는 단위 테스트를 작성합니다.
- **기존 동작을 변경하면** 관련 테스트도 갱신합니다.
- **브라우저 호환성을 확인합니다.** 대상 브라우저에서 변경 사항이 동작해야 합니다.
- **관련 예제도 실행합니다.** 기존 예제가 계속 동작하는지 확인합니다.

### 테스트 지침

- `test/` 아래에 소스와 같은 디렉터리 구조로 테스트를 배치합니다.
- 테스트 파일의 확장자는 `.test.mjs`입니다.
- 기존 테스트의 구조와 이름 지정 규칙을 따릅니다.
- 자세한 내용은 [테스트 문서](../test/README.md)를 참고하세요.

## 풀 리퀘스트 제출

1. PR 하나에는 기능 또는 수정 사항 하나를 담습니다.
2. 무엇을 왜 바꿨는지 분명하게 설명합니다.
3. `Fixes #123` 형식으로 관련 이슈를 연결합니다.
4. 테스트가 통과하고 회귀가 없는지 확인합니다.
5. 아래 코딩 규칙을 따릅니다.
6. 특히 복잡한 변경은 검토에 시간이 걸릴 수 있습니다.

### Git 작업 순서

- `main`에서 `git checkout -b feature-name`으로 기능 브랜치를 만듭니다.
- 커밋 메시지에는 바뀐 내용을 분명히 적습니다.
- 가능하면 각 커밋을 한 가지 변경 단위로 유지합니다.
- 검토 중 요청이 있으면 리베이스하거나 커밋을 합칩니다.

## 도움이 필요한 경우

- **기여 방법을 묻고 싶다면** [Discussions](https://github.com/playcanvas/engine/discussions)를 이용하세요.
- **버그를 발견했다면** 먼저 [기존 이슈](https://github.com/playcanvas/engine/issues)를 검색하세요.
- **대화하고 싶다면** [PlayCanvas 포럼](https://forum.playcanvas.com/)을 이용하세요.
- **작업을 찾고 있다면** ["good first PR" 이슈](https://github.com/playcanvas/engine/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+PR%22)를 살펴보세요.

## 코딩 규칙

### 일반 원칙

잘 알려진 JavaScript 권장 방식이 이 규칙의 바탕입니다. 대상은 현재 브라우저이며 아래의 최신 JavaScript(ES6+) 기능을 지원합니다.

### 단순하게 작성하기

단순한 코드가 좋습니다. 가로 방향의 의존성을 가진 모듈형 코드는 수직적인 의존성에 얽힌 코드보다 확장하고 다루기 쉽습니다.

### 국제 영어 또는 미국 영어 철자 사용

예를 들어 `Initialise` 대신 `Initialize`, `colour` 대신 `color`를 사용합니다.

### 사용할 수 있는 ES6+ 기능

- [`let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let), [`const`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)
- [`for of` 반복문](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)
- [화살표 함수 표현식](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [클래스](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
- [기본 매개변수](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)
- [모듈](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [옵셔널 체이닝](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
- [`static` 키워드](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/static)
- [템플릿 리터럴](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)
- [`Set`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set), [`Map`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)

### 블록을 여는 중괄호를 문과 같은 줄에 쓰기

```javascript
function inc() {
    x++;
}
```

`if` 문에도 같은 방식을 적용합니다.

```javascript
if (test) {
    // 조건이 참일 때 실행
} else {
    // 조건이 거짓일 때 실행
}
```

본문이 한 줄인 짧은 조건문에는 중괄호를 생략할 수 있습니다.

```javascript
if (test === 0)
    then();
```

### 탭 대신 공백 쓰기

편집기에서 Tab을 누르면 공백 네 개를 넣고 저장할 때 탭을 공백으로 바꾸도록 설정합니다. 브라우저마다 탭 길이가 달라 공백과 섞으면 들여쓰기가 어긋날 수 있습니다.

### 줄 끝의 공백을 제거하고 마지막 줄바꿈 넣기

파일 저장 시 줄 끝의 공백을 없애고 파일 끝에는 줄바꿈을 넣도록 편집기를 설정합니다.

### 연산자 사이에 공백 두기

```javascript
let foo = 16 + 32 / 4;

for (let i = 0; i < list.length; i++) {
    // 생략
}
```

### 익명 함수의 `function` 뒤에 공백 두기

```javascript
let fn = function () {

};
```

### 소괄호 바로 안쪽에는 공백을 넣지 않기

```javascript
foo();
bar(1, 2);
```

### 내용이 있는 대괄호와 중괄호의 안쪽에는 공백 두기

```javascript
let a = {};
let b = { key: 'value' };
let c = [];
let d = [ 32, 64 ];
```

### `var` 대신 `let`과 `const` 쓰기(ES6)

```javascript
for (let i = 0; i < items.length; i++) {
    const item = items[i];
}

var a = 10; // 권장하지 않음
```

### `for of` 반복문(ES6)

```javascript
// 인덱스로 순회
for (let i = 0; i < items.length; i++) {
    const item = items[i];
}

// 읽기 쉽지만 일반적으로 더 느릴 수 있음
for (const item of items) {

}
```

### 가능한 한 일찍 반환하거나 반복을 건너뛰기

함수에서 미리 반환하면 중첩되는 분기와 들여쓰기를 줄일 수 있습니다.

```javascript
let foo = function (bar) {
    if (! bar)
        return;

    return bar + 32;
};
```

반복문에도 같은 원칙을 적용합니다.

```javascript
for (let i = 0; i < items.length; i++) {
    if (! items[i].test)
        continue;

    items[i].bar();
}
```

### 이름 지정

#### 대소문자와 밑줄

- 네임스페이스에는 짧은 소문자 이름을 씁니다.
- 클래스는 `MyClass`처럼 대문자로 시작하는 카멜 표기법을 따릅니다.
- 변수와 일반 함수는 `mixedCase`, `myFunction`처럼 소문자로 시작합니다. 클래스 생성자는 예외입니다.
- 상수는 `THIS_IS_CONSTANT`처럼 모두 대문자로 쓰고 단어 사이에 밑줄을 넣습니다.
- JavaScript에는 네이티브 `enum`이 없으므로 타입 이름과 값을 이어 붙인 상수로 열거형을 표시합니다. 타입 이름에는 밑줄을 넣지 않고 값에는 필요에 따라 사용합니다(`CUBEFACE_POSX`, `CUBEFACE_POS_X` 모두 허용).
- 비공개 변수는 밑줄로 시작합니다(`_private`, `_privateFn`). 실제로 접근을 제한해야 하면 클로저 사용을 고려합니다.

#### 약어도 일반 단어처럼 쓰기

```javascript
let json = ''; // JSON 대신
let id = 1; // ID 대신

function getId() {} // getID 대신
function loadJson() {} // loadJSON 대신

new HttpObject(); // HTTPObject 대신
```

#### 콜백 이름을 통일하기

성공 콜백에는 `success`, 실패 콜백에는 `error`, 일반 콜백에는 `callback`을 사용합니다.

```javascript
function asyncFunction(success, error) {
    // 실행할 작업
}
```

#### `this`를 저장해야 할 때는 `self` 사용

JavaScript 스코프 동작 때문에 `this`를 별도로 보관해야 할 때는 변수 이름을 `self`로 지정합니다.

```javascript
let self = this;
```

#### `function.bind(scope)`를 피하기

```javascript
setTimeout(function() {
    this.foo();
}.bind(this)); // 권장하지 않음
```

그 대신 바깥 스코프에 `self` 참조를 보관합니다.

```javascript
let self = this;
setTimeout(function() {
    self.foo();
});
```

#### 기본 매개변수 표기법(ES6)

```javascript
// 권장
function foo(a, b = 10) {
    return a + b;
}

// 권장하지 않음
function foo(a, b) {
    if (b === undefined)
        b = 10;
    return a + b;
}
```

### 클래스 내부에서만 쓰는 속성

클래스 안에서만 접근할 속성은 `_`로 시작하도록 표시합니다. 이 접두어 자체는 외부에서 접근을 강제로 막는 기능이 아닙니다.

```javascript
class Item {
    constructor() {
        this._a = 'private';
    }

    bar() {
        this._a += '!';
    }
}

let foo = new Item();
foo._a += '?'; // 권장하지 않음
```

### 객체의 자체 속성만 순회하기

객체 속성을 순회할 때는 프로토타입에서 상속한 속성이 의도치 않게 포함되지 않도록 `hasOwnProperty()`를 사용합니다.

```javascript
for (let key in values) {
    if (! values.hasOwnProperty(key))
        continue;

    doStuff(values[key]);
}
```

### 소스 파일 이름

파일 이름은 클래스 이름을 기준으로 하고, 영문 소문자와 하이픈을 씁니다. 일반적으로 `file-name.js` 형식입니다. 예를 들어 `asset-registry.js`, `graph-node.js`가 있습니다.

### 네임스페이스 및 클래스(ES6)

PlayCanvas API는 `pc` 네임스페이스에 들어갑니다. 빌드 스크립트가 이를 처리하므로 소스에서는 ES6 `import`와 `export`를 사용합니다. 엔진 코드의 대부분을 이루는 `class` 정의는 아래 구조를 따릅니다.

```javascript
class Class {
    someFunc(x) { }
}

export { Class };
```

기존 클래스를 확장할 수도 있습니다.

```javascript
import { Class } from './class.js';

class SubClass extends Class {
    constructor() {
        // 부모 클래스의 생성자를 호출
        super();
    }

    someFunc(x) {
        // 재정의한 메서드에서 부모 메서드를 호출
        super.someFunc(x);
    }
}

export { SubClass };
```

클래스를 정의할 때는 `prototype`에 직접 함수를 붙이는 대신 `class`를 사용합니다.

```javascript
// 권장
class Class {
    someFunc() { }
}

// 권장하지 않음
function Class() { }
Class.prototype.someFunc = function() { };
```
